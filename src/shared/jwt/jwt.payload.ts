import { ClaimerType } from '@app/enums/ClaimerType';

export interface IJwtPayload {
  email: string;
  sub: number;
  claimerType?: ClaimerType;
  isRefresh?: boolean;
  iat?: number;
  exp?: number;
}
