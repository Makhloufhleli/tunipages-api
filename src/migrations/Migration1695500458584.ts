
          import { MigrationInterface, QueryRunner } from "typeorm";
  
          export class Migration1695500458584 implements MigrationInterface {
            name = 'Migration1695500458584'
  
            public async up(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("ALTER TABLE `user` ADD `isSUper` tinyint NULL DEFAULT 0");
            }
  
            public async down(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("ALTER TABLE `user` DROP COLUMN `isSUper`");
            }
          }
        