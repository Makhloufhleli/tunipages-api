
          import { MigrationInterface, QueryRunner } from "typeorm";
  
          export class Migration1692821042410 implements MigrationInterface {
            name = 'Migration1692821042410'
  
            public async up(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("ALTER TABLE `region` DROP FOREIGN KEY `FK_75ceb9efda6c228a50d88dcdfb8`");
await queryRunner.query("ALTER TABLE `region` CHANGE `countryId` `countryId` int NULL");
await queryRunner.query("ALTER TABLE `region` ADD CONSTRAINT `FK_75ceb9efda6c228a50d88dcdfb8` FOREIGN KEY (`countryId`) REFERENCES `country`(`id`) ON DELETE NO ACTION ON UPDATE NO ACTION");
            }
  
            public async down(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("ALTER TABLE `region` ADD CONSTRAINT `FK_75ceb9efda6c228a50d88dcdfb8` FOREIGN KEY (`countryId`) REFERENCES `country`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION");
await queryRunner.query("ALTER TABLE `region` CHANGE `countryId` `countryId` int NOT NULL");
await queryRunner.query("ALTER TABLE `region` DROP FOREIGN KEY `FK_75ceb9efda6c228a50d88dcdfb8`");
            }
          }
        