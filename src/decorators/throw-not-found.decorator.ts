import { Logger, NotFoundException } from '@nestjs/common';

export function ThrowNotFound(): MethodDecorator {
  return (target: any, propertyKey: string, descriptor: PropertyDescriptor) => {
    const originalMethod = descriptor.value;

    descriptor.value = async function (...args: any[]): Promise<any> {
      try {
        const result = await originalMethod.apply(this, args);
        if (!result) {
          throw new NotFoundException(`No resource found with param: ${args[0]}`);
        }
        return result;
      } catch (error) {
        Logger.error(error.message, error.stack, 'ThrowNotFound');
        throw error;
      }
    };

    return descriptor;
  };
}
