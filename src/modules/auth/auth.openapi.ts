import { Public } from '@app/decorators/public.decorator';
import { AccessTokenGuard } from '@app/guards/access-token.guard';
import { RefreshTokenGuard } from '@app/guards/refresh-token.guard';
import { AuthResponseDto } from '@app/modules/auth/dto/auth-response.dto';
import { ForgotPasswordResponseDto } from '@app/modules/auth/dto/forgot-password-response.dto';
import { ForgotPasswordDto } from '@app/modules/auth/dto/forgot-password.dto';
import { LoginDto } from '@app/modules/auth/dto/login.dto';
import { ResetPasswordResponseDto } from '@app/modules/auth/dto/reset-password-response.dto';
import { ResetPasswordDto } from '@app/modules/auth/dto/reset-password.dto';
import {
  Delete,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
  UseGuards,
  applyDecorators,
} from '@nestjs/common';
import {
  ApiBody,
  ApiHeader,
  ApiOkResponse,
  ApiOperation,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';

export const LoginApiDocs = () =>
  applyDecorators(
    Public(),
    Post('login'),
    ApiTags('Auth'),

    ApiSecurity('JWT-auth'),
    ApiOperation({
      summary:
        'Login user and return access token, refresh token, tokens expiration time and use object',
    }),
    ApiBody({
      type: LoginDto,
    }),
    ApiOkResponse({
      type: AuthResponseDto,
    }),
    HttpCode(HttpStatus.OK),
  );

export const RefreshApiDocs = () =>
  applyDecorators(
    Patch('refresh'),
    ApiTags('Auth'),
    ApiSecurity('JWT-auth'),
    ApiOperation({
      summary: 'refresh access token based on refresh token',
    }),
    ApiOkResponse({
      type: AuthResponseDto,
    }),
    HttpCode(HttpStatus.OK),
    UseGuards(RefreshTokenGuard),
  );

export const LogoutApiDocs = () =>
  applyDecorators(
    Delete('logout'),
    ApiTags('Auth'),
    ApiSecurity('JWT-auth'),
    ApiOperation({
      summary: 'refresh access token based on refresh token',
    }),
    ApiOkResponse({
      type: Boolean,
    }),
    UseGuards(AccessTokenGuard),
    HttpCode(HttpStatus.OK),
    ApiHeader({
      name: 'x-lang',
      enum: ['en-US', 'fr-FR'],
      example: 'en-US',
    }),
  );

export const ForgotPasswordApiDocs = () =>
  applyDecorators(
    Public(),
    Post('forgot-password'),
    ApiTags('Auth'),
    ApiOperation({
      summary: 'Send email with reset password link to user email address',
    }),
    ApiBody({
      type: ForgotPasswordDto,
    }),
    ApiOkResponse({
      type: ForgotPasswordResponseDto,
    }),
    HttpCode(HttpStatus.OK),
    ApiHeader({
      name: 'x-lang',
      enum: ['en-US', 'fr-FR'],
      example: 'en-US',
    }),
  );

export const ResetPasswordApiDocs = () =>
  applyDecorators(
    Public(),
    Post('reset-password'),
    ApiTags('Auth'),
    ApiOperation({
      summary: 'Reset user password based on reset token',
    }),
    ApiBody({
      type: ResetPasswordDto,
    }),
    ApiOkResponse({
      type: ResetPasswordResponseDto,
    }),
    HttpCode(HttpStatus.OK),
    ApiHeader({
      name: 'x-lang',
      enum: ['en-US', 'fr-FR'],
      example: 'en-US',
    }),
  );
