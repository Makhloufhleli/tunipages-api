
          import { MigrationInterface, QueryRunner } from "typeorm";
  
          export class Migration1691935134235 implements MigrationInterface {
            name = 'Migration1691935134235'
  
            public async up(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("ALTER TABLE `currency` ADD `code` varchar(255) NOT NULL");
            }
  
            public async down(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("ALTER TABLE `currency` DROP COLUMN `code`");
            }
          }
        