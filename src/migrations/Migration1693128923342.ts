
          import { MigrationInterface, QueryRunner } from "typeorm";
  
          export class Migration1693128923342 implements MigrationInterface {
            name = 'Migration1693128923342'
  
            public async up(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("ALTER TABLE `country` ADD UNIQUE INDEX `IDX_2c5aa339240c0c3ae97fcc9dc4` (`name`)");
            }
  
            public async down(queryRunner: QueryRunner): Promise<void> {
              await queryRunner.query("ALTER TABLE `country` DROP INDEX `IDX_2c5aa339240c0c3ae97fcc9dc4`");
            }
          }
        