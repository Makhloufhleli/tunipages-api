/* eslint-disable @typescript-eslint/naming-convention */

import { Ability } from '@app/entities/Ability';
import { Activity } from '@app/entities/Activity';
import { Admin } from '@app/entities/Admin';
import { Agency } from '@app/entities/Agency';
import { Avis } from '@app/entities/Avis';
import { BusinessSector } from '@app/entities/BusinessSector';
import { Client } from '@app/entities/Client';
import { ClientBusinessSectors } from '@app/entities/ClientBusinessSectors';
import { Country } from '@app/entities/Country';
import { Currency } from '@app/entities/Currency';
import { Device } from '@app/entities/Device';
import { File } from '@app/entities/File';
import { Permission } from '@app/entities/Permission';
import { PermissionAbilities } from '@app/entities/PermissionAbilities';
import { Promoter } from '@app/entities/Promoter';
import { Region } from '@app/entities/Region';
import { StaticContents } from '@app/entities/StaticContents';
import { Subscription } from '@app/entities/Subscription';
import { SubscriptionConfig } from '@app/entities/SubscriptionConfig';
import { SubscriptionDiscount } from '@app/entities/SubscriptionDiscount';
import { Tender } from '@app/entities/Tender';
import { TermsOfUse } from '@app/entities/TermsOfUse';
import { User } from '@app/entities/User';
import { UserPermission } from '@app/entities/UserPermission';
import type { InferSubjects } from '@casl/ability';

export type AppSubjects =
  | InferSubjects<
      | typeof Ability
      | typeof Activity
      | typeof Admin
      | typeof Agency
      | typeof Avis
      | typeof BusinessSector
      | typeof Client
      | typeof ClientBusinessSectors
      | typeof Country
      | typeof Currency
      | typeof Device
      | typeof File
      | typeof Permission
      | typeof PermissionAbilities
      | typeof Promoter
      | typeof Region
      | typeof StaticContents
      | typeof Subscription
      | typeof SubscriptionConfig
      | typeof SubscriptionDiscount
      | typeof Tender
      | typeof TermsOfUse
      | typeof User
      | typeof UserPermission
    >
  | 'all';

export const subjectNames: Record<
  string,
  | typeof Ability
  | typeof Activity
  | typeof Admin
  | typeof Agency
  | typeof Avis
  | typeof BusinessSector
  | typeof Client
  | typeof ClientBusinessSectors
  | typeof Country
  | typeof Currency
  | typeof Device
  | typeof File
  | typeof Permission
  | typeof PermissionAbilities
  | typeof Promoter
  | typeof Region
  | typeof StaticContents
  | typeof Subscription
  | typeof SubscriptionConfig
  | typeof SubscriptionDiscount
  | typeof Tender
  | typeof TermsOfUse
  | typeof User
  | typeof UserPermission
> = {
  abilities: Ability,
  activities: Activity,
  admins: Admin,
  agencies: Agency,
  avis: Avis,
  businessSectors: BusinessSector,
  clients: Client,
  clientsBusinessSectors: ClientBusinessSectors,
  countries: Country,
  currencies: Currency,
  devices: Device,
  files: File,
  permissions: Permission,
  permissionsAbilities: PermissionAbilities,
  promoters: Promoter,
  regions: Region,
  staticContents: StaticContents,
  subscriptions: Subscription,
  subscriptionsConfig: SubscriptionConfig,
  subscriptionsDiscounts: SubscriptionDiscount,
  tenders: Tender,
  termsOfUse: TermsOfUse,
  users: User,
  usersPermissions: UserPermission,
};
