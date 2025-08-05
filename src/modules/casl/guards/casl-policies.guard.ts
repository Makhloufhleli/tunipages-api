import { CASL_POLICIES_KEY } from '@app/modules/casl/decorators/casl-policies.decorator';
import {
  CASL_ABILITY_FACTORY,
  ICaslAbilityFactory,
} from '@app/modules/casl/interfaces/ICaslAbility.factory';
import type { ICaslPolicyHandler } from '@app/modules/casl/interfaces/ICaslPolicy.handler';
import type {
  CaslPolicyHandler,
  CaslPolicyHandlerCallback,
} from '@app/modules/casl/types/casl-policy.handler';
import type { CaslAbility } from '@app/modules/casl/types/casl.ability';
import type { AbilityTuple } from '@casl/ability';
import { defineAbility } from '@casl/ability';
import type { CanActivate, ExecutionContext, Type } from '@nestjs/common';
import { Inject, Injectable } from '@nestjs/common';
import { ContextIdFactory, ModuleRef, REQUEST, Reflector } from '@nestjs/core';

@Injectable()
export class CaslPoliciesGuard<T extends AbilityTuple> implements CanActivate {
  constructor(
    @Inject(REQUEST)
    private request: Record<string, unknown>,
    @Inject(CASL_ABILITY_FACTORY)
    private caslAbilityFactory: ICaslAbilityFactory<T>,
    private reflector: Reflector,
    private moduleRef: ModuleRef,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const policyHandlers = this.reflector.getAllAndOverride<Array<CaslPolicyHandler<T>>>(
      CASL_POLICIES_KEY,
      [context.getHandler(), context.getClass()],
    );

    const ability = await defineAbility<CaslAbility<T>>(
      async (can, cannot) => {
        await this.caslAbilityFactory.defineAbility(can, cannot);
      },
      {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        detectSubjectType: (subject) => subject.constructor as any,
      },
    );

    if (!Array.isArray(policyHandlers) || policyHandlers.length === 0) {
      return true;
    }

    const handlersResponses = await Promise.all(
      policyHandlers.map(async (handler) => this.execPolicyHandler(handler, ability)),
    );

    return handlersResponses.every(Boolean);
  }

  private async execPolicyHandler(handler: CaslPolicyHandler<T>, ability: CaslAbility<T>) {
    // The handler is a class extending ICaslPolicyHandler
    if ((handler as Type).name) {
      // We resolve an instance for the current request
      const handlerInstance = await this.moduleRef.resolve(
        handler as Type<ICaslPolicyHandler<T>>,
        ContextIdFactory.getByRequest(this.request),
        { strict: false },
      );

      return this.execObjectPolicyHandler(handlerInstance, ability);
    }

    // The handler is a function of the type CaslPolicyHandlerCallback
    if (typeof handler === 'function') {
      return (handler as CaslPolicyHandlerCallback<T>)(ability);
    }

    // The handler is an instance implementing ICaslPolicyHandler
    return this.execObjectPolicyHandler(handler, ability);
  }

  private async execObjectPolicyHandler(handler: ICaslPolicyHandler<T>, ability: CaslAbility<T>) {
    const subject = await handler.resolveSubject?.();

    this.request.caslSubjects = [...((this.request.caslSubjects as [] | undefined) ?? []), subject];

    return handler.handle(ability, subject);
  }
}
