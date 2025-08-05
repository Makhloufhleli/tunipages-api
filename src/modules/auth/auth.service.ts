import { environmentConstants } from '@app/constants/environment.constants';
import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Device } from '@app/entities/Device';
import { ClaimerType } from '@app/enums/ClaimerType';
import { IAuthService } from '@app/modules/auth/auth.service.interface';
import { AuthResponseDto } from '@app/modules/auth/dto/auth-response.dto';
import { ForgotPasswordResponseDto } from '@app/modules/auth/dto/forgot-password-response.dto';
import { ForgotPasswordDto } from '@app/modules/auth/dto/forgot-password.dto';
import { LoginDto } from '@app/modules/auth/dto/login.dto';
import { RefreshTokenDto } from '@app/modules/auth/dto/refresh-token.dto';
import { ResetPasswordResponseDto } from '@app/modules/auth/dto/reset-password-response.dto';
import { ResetPasswordDto } from '@app/modules/auth/dto/reset-password.dto';
import { DEVICE_SERVICE, IDeviceService } from '@app/modules/device/device.service.interface';
import { IJwtService, JWT_SERVICE } from '@app/modules/jwt/jwt.service.interface.ts';
import { IUserService, USER_SERVICE } from '@app/modules/user/user.service.interface';
import { MailerService } from '@nestjs-modules/mailer';
import { BadRequestException, Inject, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { I18nContext, I18nService } from 'nestjs-i18n';
import { Admin } from './../../entities/Admin';

const { environment } = environmentConstants;
@Injectable()
export class AuthService implements IAuthService {
  private readonly logger = new Logger(AuthService.name);

  @Inject(USER_SERVICE)
  private readonly userService: IUserService;
  @Inject(JWT_SERVICE)
  private readonly jwtService: IJwtService;
  @Inject(DEVICE_SERVICE)
  private readonly sessionService: IDeviceService;
  @Inject()
  private readonly mailerService: MailerService;
  @Inject(I18nService)
  private readonly translationService: I18nService;
  @Inject()
  private readonly configService: ConfigService;

  @TryCatch()
  async resetPassword(resetPasswordDto: ResetPasswordDto): Promise<ResetPasswordResponseDto> {
    const { password, token } = resetPasswordDto;

    Logger.debug(JSON.stringify(resetPasswordDto), AuthService.name);

    try {
      const isValidToken = await this.jwtService.verifyResetPasswordToken(token);
      if (!isValidToken) {
        throw new BadRequestException(
          this.translationService.translate('auth.invalid_reset_password_token', {
            lang: I18nContext.current().lang,
          }),
        );
      }
    } catch (error) {
      throw new BadRequestException(
        this.translationService.translate('auth.invalid_reset_password_token', {
          lang: I18nContext.current().lang,
        }),
      );
    }

    const { sub } = await this.jwtService.decodeJwt(token);

    const user = await this.userService.getUserById(sub);

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;

    await this.userService.updateUser(sub, user);

    return Promise.resolve({
      message: this.translationService.translate('auth.password_reset_success', {
        lang: I18nContext.current().lang,
      }),
    });
  }

  @TryCatch()
  async sendForgotPasswordEmail(
    forgotPasswordDto: ForgotPasswordDto,
  ): Promise<ForgotPasswordResponseDto> {
    const { email } = forgotPasswordDto;

    if (!(await this.userService.isEmailExists(email))) {
      throw new NotFoundException(
        `${this.translationService.translate('auth.user_not_found_with_mail', {
          lang: I18nContext.current().lang,
        })}: ${email}`,
      );
    }

    const user = await this.userService.getUserByEmail(email);

    const token = await this.jwtService.signResetPasswordToken(
      user.id,
      user.email,
      user instanceof Admin ? ClaimerType.Admin : ClaimerType.Client,
    );

    this.mailerService
      .sendMail({
        to: email,
        subject: this.translationService.translate('auth.reset_password_subject', {
          lang: I18nContext.current().lang,
        }),
        template: process.cwd() + '/src/templates/forgot-password',
        context: {
          pageTitle: 'Forgot Password',
          message: `hey ${user.firstName} ${user.lastName}!`,
          description: this.translationService.translate('auth.reset_password_description', {
            lang: I18nContext.current().lang,
          }),
          link: `${this.configService.get<string>(
            environment.BO_BASE_URL,
          )}/auth/reset-password?token=${token}`,
          buttonLabel: this.translationService.translate('auth.reset_password_button_label', {
            lang: I18nContext.current().lang,
          }),
        },
      })
      .then(() => {
        this.logger.log(`Email sent to ${email}`);
      })
      .catch((error) => {
        this.logger.error(error);
        throw error;
      });

    return Promise.resolve({ message: 'Email sent successfully' });
  }

  /**
   * The `logout` function logs out a user by expiring their session on a specific device.
   * @param {number} userId - The userId parameter is a number that represents the unique identifier of
   * the user who wants to logout.
   * @param {string} userAgent - The `userAgent` parameter is a string that represents the user agent
   * of the device from which the user is logging out. A user agent is a string that identifies the
   * client software, such as a web browser or a mobile app, that is being used to access a server.
   * @returns a Promise that resolves to a boolean value.
   */
  @TryCatch()
  async logout(userId: number, userAgent: string): Promise<boolean> {
    return await this.sessionService.expireDeviceByUserAgent(userId, userAgent);
  }

  /**
   * The `refresh` function takes in a user ID, user agent, and refresh token, and returns an
   * authentication response DTO after refreshing the tokens.
   * @param {number} userId - The user ID of the user who needs to refresh their tokens.
   * @param {string} userAgent - A string representing the user agent of the client making the request.
   * @param {RefreshTokenDto} refreshTokenDto - An object containing the refresh token.
   * @returns a Promise that resolves to an object of type AuthResponseDto.
   */
  async refresh(
    userId: number,
    userAgent: string,
    refreshTokenDto: RefreshTokenDto,
  ): Promise<AuthResponseDto> {
    const { refreshToken } = refreshTokenDto;
    try {
      const user = await this.userService.getUserById(userId);
      return {
        ...(await this.jwtService.refreshTokens(
          userId,
          userAgent,
          refreshToken,
          user instanceof Admin ? ClaimerType.Admin : ClaimerType.Client,
        )),
        user,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  /**
   * The `login` function is an asynchronous function that handles the login process by verifying the
   * user's email and password, generating tokens, and creating or updating the user's device session.
   * @param {LoginDto} LoginDto - The LoginDto is an object that contains the following properties:
   * @returns an object that includes the user and tokens.
   */
  async login(LoginDto: LoginDto): Promise<AuthResponseDto> {
    try {
      if (!(await this.userService.isEmailExists(LoginDto.email))) {
        throw new BadRequestException('Invalid  email or password');
      }
      // verify user password
      const user = await this.userService.getUserByEmail(LoginDto.email);

      if (!(await bcrypt.compare(LoginDto.password, user.password))) {
        throw new BadRequestException('Invalid  email or password');
      }

      // Prepare tokens
      const tokens = await this.jwtService.signTokens(
        user.id,
        user.email,
        user instanceof Admin ? ClaimerType.Admin : ClaimerType.Client,
      );

      // Hash refresh token to safely save it into the database
      const hashedRefresh = await bcrypt.hash(tokens.refreshToken, 10);

      // Check if is already connected with the same device
      const isAlreadyConnectedWithAgent = await this.sessionService.isAlreadyHaveDevice(
        user.id,
        LoginDto.values.userAgent,
      );

      if (isAlreadyConnectedWithAgent) {
        // get saved device to update
        const savedSession = await this.sessionService.getDeviceByUserIdAndUserAgent(
          user.id,
          LoginDto.values.userAgent,
        );
        // if is already connected update the device with a new refresh token
        await this.sessionService.updateDevice(savedSession.id, hashedRefresh);

        return {
          user,
          ...tokens,
        };
      } else {
        // Create a new device
        const userSession = new Device();
        userSession.userAgent = LoginDto.values.userAgent;
        userSession.ipAddress = LoginDto.values.ipAddress;
        userSession.user = user;
        userSession.refreshToken = hashedRefresh;

        await this.sessionService.createDevice(userSession);

        return {
          user,
          ...tokens,
        };
      }
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  async generatePassword(): Promise<string> {
    const characters =
      'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[{]}|;:,<.>/?';
    let password = '';

    // Generate the required characters
    password += await this.getRandomCharacter('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    password += await this.getRandomCharacter('0123456789');
    password += await this.getRandomCharacter('!@#$%^&*()-_=+[{]}|;:,<.>/?');

    // Fill the remaining characters randomly
    for (let i = 0; i < 5; i++) {
      password += await this.getRandomCharacter(characters);
    }

    // Shuffle the password to ensure randomness
    password = await this.shuffleString(password);

    return password;
  }

  private async getRandomCharacter(characters: string) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    return characters[randomIndex];
  }

  private async shuffleString(string: string) {
    const array = string.split('');
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array.join('');
  }
}
