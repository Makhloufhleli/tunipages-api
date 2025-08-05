
          import { MigrationInterface, QueryRunner } from "typeorm";
  
          export class Migration1691706421189 implements MigrationInterface {
            name = 'Migration1691706421189'
  
            public async up(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("CREATE TABLE `subscription_config` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `pricePerMonth` int NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `subscription_discount` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `discountPercentage` int NOT NULL, `unit` enum ('month', 'year') NOT NULL DEFAULT 'month', `subscriptionConfigId` int NULL, `subscriptionId` int NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `subscription` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `unit` enum ('month', 'year') NOT NULL DEFAULT 'month', `duration` int NOT NULL, `lastNotificationSentAt` timestamp NULL, `clientId` int NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `device` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `userAgent` varchar(255) NOT NULL, `ipAddress` varchar(255) NOT NULL, `refreshToken` text NULL, `isExpired` tinyint NOT NULL DEFAULT 0, `userId` int NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `file` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `path` varchar(255) NULL, `user_id` int NULL, UNIQUE INDEX `REL_516f1cf15166fd07b732b4b6ab` (`user_id`), PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `user` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `firstName` varchar(128) NULL, `lastName` varchar(128) NULL, `gender` enum ('male', 'female') NOT NULL DEFAULT 'male', `email` varchar(255) NOT NULL, `password` varchar(128) NULL, `address` varchar(255) NULL, `taxNumber` varchar(255) NULL, `companyName` varchar(255) NULL, `type` varchar(255) NOT NULL, `agencyId` int NULL, UNIQUE INDEX `IDX_e12875dfb3b1d92d7d7c5377e2` (`email`), INDEX `IDX_31ef2b4d30675d0c15056b7f6e` (`type`), PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `client_business_sectors` (`clientId` int NOT NULL, `sectorId` int NOT NULL, PRIMARY KEY (`clientId`, `sectorId`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `business_sector` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `name` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `activity` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `name` varchar(255) NOT NULL, `sectorId` int NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `avis` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `name` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `tender` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `status` enum ('new', 'open', 'expired') NOT NULL DEFAULT 'new', `title` varchar(255) NOT NULL, `description` varchar(255) NOT NULL, `price` int NOT NULL, `expirationDate` date NOT NULL, `type` enum ('public', 'private') NOT NULL DEFAULT 'public', `startBiddingDate` date NOT NULL, `source` varchar(255) NOT NULL, `reference` varchar(255) NOT NULL, `specificationsReceivingAddress` varchar(255) NOT NULL, `specificationsPrice` varchar(255) NOT NULL, `activityId` int NULL, `avisId` int NULL, `regionId` int NULL, `promoterId` int NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `region` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `name` varchar(255) NOT NULL, `zipCode` varchar(255) NOT NULL, `countryId` int NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `country` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `name` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `currency` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `name` varchar(255) NOT NULL, `symbol` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `agency` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `address` varchar(255) NOT NULL, `phone` varchar(255) NOT NULL, `email` varchar(255) NOT NULL, `currencyId` int NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `permission` (`id` int NOT NULL AUTO_INCREMENT, `name` varchar(255) NOT NULL, `description` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `permission_abilities` (`permissionId` int NOT NULL, `abilityId` int NOT NULL, PRIMARY KEY (`permissionId`, `abilityId`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `ability` (`id` int NOT NULL AUTO_INCREMENT, `action` enum ('manage', 'list', 'read', 'create', 'update', 'delete', 'archive') NOT NULL DEFAULT 'read', `subjectName` varchar(255) NOT NULL, `label` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `static_contents` (`id` int NOT NULL AUTO_INCREMENT, `createdAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updatedAt` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `deletedAt` datetime(6) NULL, `title` varchar(255) NOT NULL, `description` varchar(255) NOT NULL, `redirectionUrl` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `terms_of_use` (`id` int NOT NULL AUTO_INCREMENT, `content` varchar(255) NOT NULL, PRIMARY KEY (`id`)) ENGINE=InnoDB");
await queryRunner.query("CREATE TABLE `user_permission` (`permissionId` int NOT NULL, `userId` int NOT NULL, PRIMARY KEY (`permissionId`, `userId`)) ENGINE=InnoDB");
await queryRunner.query("ALTER TABLE `subscription_discount` ADD CONSTRAINT `FK_8e380c63e4086a59189f9517250` FOREIGN KEY (`subscriptionConfigId`) REFERENCES `subscription_config`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `subscription_discount` ADD CONSTRAINT `FK_4070c660a9313271faa1191abb8` FOREIGN KEY (`subscriptionId`) REFERENCES `subscription`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `subscription` ADD CONSTRAINT `FK_abf97d7c93eb255c0f18dee2a55` FOREIGN KEY (`clientId`) REFERENCES `user`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `device` ADD CONSTRAINT `FK_9eb58b0b777dbc2864820228ebc` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `file` ADD CONSTRAINT `FK_516f1cf15166fd07b732b4b6ab0` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `user` ADD CONSTRAINT `FK_ffe98999bc6a1edce7af102f74c` FOREIGN KEY (`agencyId`) REFERENCES `agency`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `client_business_sectors` ADD CONSTRAINT `FK_033c3081ced05ff960db2cc076b` FOREIGN KEY (`clientId`) REFERENCES `user`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `client_business_sectors` ADD CONSTRAINT `FK_43cfe0a3e98595a89c6fa2bee8a` FOREIGN KEY (`sectorId`) REFERENCES `business_sector`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `activity` ADD CONSTRAINT `FK_7da3446c7541a19a778cd30c02b` FOREIGN KEY (`sectorId`) REFERENCES `business_sector`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `tender` ADD CONSTRAINT `FK_fbcd56f1b95223d651527d3ab60` FOREIGN KEY (`activityId`) REFERENCES `activity`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `tender` ADD CONSTRAINT `FK_0fe289b1ef4ec2626bb6e4d35d6` FOREIGN KEY (`avisId`) REFERENCES `avis`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `tender` ADD CONSTRAINT `FK_62796dc084dc9357b37bd9bc103` FOREIGN KEY (`regionId`) REFERENCES `region`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `tender` ADD CONSTRAINT `FK_5ae25d1ac7d104d33df354d1e5d` FOREIGN KEY (`promoterId`) REFERENCES `user`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `region` ADD CONSTRAINT `FK_75ceb9efda6c228a50d88dcdfb8` FOREIGN KEY (`countryId`) REFERENCES `country`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `agency` ADD CONSTRAINT `FK_8a05a6c072dd0ff6dea58c4e51b` FOREIGN KEY (`currencyId`) REFERENCES `currency`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `permission_abilities` ADD CONSTRAINT `FK_f0fef7827d1949651f2f8d8fd09` FOREIGN KEY (`permissionId`) REFERENCES `permission`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `permission_abilities` ADD CONSTRAINT `FK_8348f7ca692b4481cc2e72dfc79` FOREIGN KEY (`abilityId`) REFERENCES `ability`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `user_permission` ADD CONSTRAINT `FK_a592f2df24c9d464afd71401ff6` FOREIGN KEY (`permissionId`) REFERENCES `permission`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `user_permission` ADD CONSTRAINT `FK_deb59c09715314aed1866e18a81` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
            }
  
            public async down(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("DROP TABLE `subscription_config`");
await queryRunner.query("DROP TABLE `subscription_discount`");
await queryRunner.query("DROP TABLE `subscription`");
await queryRunner.query("DROP TABLE `device`");
await queryRunner.query("DROP TABLE `file`");
await queryRunner.query("DROP INDEX `REL_516f1cf15166fd07b732b4b6ab` ON `file`");
await queryRunner.query("DROP TABLE `user`");
await queryRunner.query("DROP INDEX `IDX_e12875dfb3b1d92d7d7c5377e2` ON `user`");
await queryRunner.query("DROP INDEX `IDX_31ef2b4d30675d0c15056b7f6e` ON `user`");
await queryRunner.query("DROP TABLE `client_business_sectors`");
await queryRunner.query("DROP TABLE `business_sector`");
await queryRunner.query("DROP TABLE `activity`");
await queryRunner.query("DROP TABLE `avis`");
await queryRunner.query("DROP TABLE `tender`");
await queryRunner.query("DROP TABLE `region`");
await queryRunner.query("DROP TABLE `country`");
await queryRunner.query("DROP TABLE `currency`");
await queryRunner.query("DROP TABLE `agency`");
await queryRunner.query("DROP TABLE `permission`");
await queryRunner.query("DROP TABLE `permission_abilities`");
await queryRunner.query("DROP TABLE `ability`");
await queryRunner.query("DROP TABLE `static_contents`");
await queryRunner.query("DROP TABLE `terms_of_use`");
await queryRunner.query("DROP TABLE `user_permission`");
await queryRunner.query("ALTER TABLE `subscription_discount` DROP FOREIGN KEY `FK_8e380c63e4086a59189f9517250`");
await queryRunner.query("ALTER TABLE `subscription_discount` DROP FOREIGN KEY `FK_4070c660a9313271faa1191abb8`");
await queryRunner.query("ALTER TABLE `subscription` DROP FOREIGN KEY `FK_abf97d7c93eb255c0f18dee2a55`");
await queryRunner.query("ALTER TABLE `device` DROP FOREIGN KEY `FK_9eb58b0b777dbc2864820228ebc`");
await queryRunner.query("ALTER TABLE `file` DROP FOREIGN KEY `FK_516f1cf15166fd07b732b4b6ab0`");
await queryRunner.query("ALTER TABLE `user` DROP FOREIGN KEY `FK_ffe98999bc6a1edce7af102f74c`");
await queryRunner.query("ALTER TABLE `client_business_sectors` DROP FOREIGN KEY `FK_033c3081ced05ff960db2cc076b`");
await queryRunner.query("ALTER TABLE `client_business_sectors` DROP FOREIGN KEY `FK_43cfe0a3e98595a89c6fa2bee8a`");
await queryRunner.query("ALTER TABLE `activity` DROP FOREIGN KEY `FK_7da3446c7541a19a778cd30c02b`");
await queryRunner.query("ALTER TABLE `tender` DROP FOREIGN KEY `FK_fbcd56f1b95223d651527d3ab60`");
await queryRunner.query("ALTER TABLE `tender` DROP FOREIGN KEY `FK_0fe289b1ef4ec2626bb6e4d35d6`");
await queryRunner.query("ALTER TABLE `tender` DROP FOREIGN KEY `FK_62796dc084dc9357b37bd9bc103`");
await queryRunner.query("ALTER TABLE `tender` DROP FOREIGN KEY `FK_5ae25d1ac7d104d33df354d1e5d`");
await queryRunner.query("ALTER TABLE `region` DROP FOREIGN KEY `FK_75ceb9efda6c228a50d88dcdfb8`");
await queryRunner.query("ALTER TABLE `agency` DROP FOREIGN KEY `FK_8a05a6c072dd0ff6dea58c4e51b`");
await queryRunner.query("ALTER TABLE `permission_abilities` DROP FOREIGN KEY `FK_f0fef7827d1949651f2f8d8fd09`");
await queryRunner.query("ALTER TABLE `permission_abilities` DROP FOREIGN KEY `FK_8348f7ca692b4481cc2e72dfc79`");
await queryRunner.query("ALTER TABLE `user_permission` DROP FOREIGN KEY `FK_a592f2df24c9d464afd71401ff6`");
await queryRunner.query("ALTER TABLE `user_permission` DROP FOREIGN KEY `FK_deb59c09715314aed1866e18a81`");
            }
          }
        