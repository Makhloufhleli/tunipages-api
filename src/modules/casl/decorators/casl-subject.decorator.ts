import type { ExecutionContext } from '@nestjs/common';
import { createParamDecorator } from '@nestjs/common';

export const CaslSubject = createParamDecorator(
  (data: number | undefined, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest();

    return (request?.caslSubjects ?? [])[data ?? 0];
  },
);
