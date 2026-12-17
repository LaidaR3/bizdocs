import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCompanies1797538219732 implements MigrationInterface {
    name = 'CreateCompanies1797538219732'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."company_status" AS ENUM('active', 'suspended', 'archived')`);
        await queryRunner.query(`CREATE TABLE "companies" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(255) NOT NULL, "slug" character varying(100) NOT NULL, "registration_number" character varying(50), "fiscal_number" character varying(50), "email" character varying(255), "phone" character varying(30), "address" character varying(255), "city" character varying(100), "country_code" character varying(2) NOT NULL, "status" "public"."company_status" NOT NULL DEFAULT 'active', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_b28b07d25e4324eee577de5496d" UNIQUE ("slug"), CONSTRAINT "PK_d4bc3e82a314fa9e29f652c2c22" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "companies"`);
        await queryRunner.query(`DROP TYPE "public"."company_status"`);
    }

}
