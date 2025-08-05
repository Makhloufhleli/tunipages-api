import { Logger } from '@nestjs/common';

export function TryCatch(): MethodDecorator {
  return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]): Promise<any> {
      try {
        const result = await originalMethod.apply(this, args);
        return result;
      } catch (error) {
        Logger.error(error, target.constructor.name);
        throw error;
      }
    };
    return descriptor;
  };
}
