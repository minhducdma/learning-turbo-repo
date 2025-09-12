import { Migration } from '@mikro-orm/migrations';

export class Migration20250912085626_AddPasswordHashColumn extends Migration {
  override async up(): Promise<void> {
    this.addSql(`drop table if exists "sessions" cascade;`);

    this.addSql(
      `alter table "users" drop column "password", drop column "email_verified", drop column "image";`
    );

    this.addSql(
      `alter table "users" add column "password_hash" varchar(255) not null default '';`
    );
  }

  override async down(): Promise<void> {
    this.addSql(
      `create table "sessions" ("id" uuid not null, "user_id" int4 not null, "token" varchar(255) not null, "expires_at" timestamptz(6) not null, "ip_address" text null, "user_agent" text null, "created_at" timestamptz(6) not null default CURRENT_TIMESTAMP, "updated_at" timestamptz(6) not null default CURRENT_TIMESTAMP, constraint "sessions_pkey" primary key ("id"));`
    );

    this.addSql(`alter table "users" drop column "password_hash";`);

    this.addSql(
      `alter table "users" add column "password" varchar(255) not null default '', add column "email_verified" bool not null default false, add column "image" varchar(255) null;`
    );
  }
}
