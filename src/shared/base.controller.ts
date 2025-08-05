import { Logger } from '@nestjs/common';

export class BaseController {
  protected async catchAsync(callBack: any): Promise<any> {
    try {
      return await callBack();
    } catch (error) {
      Logger.error(error, this.constructor.name);
      throw error;
    }
  }
}
