import { Migration } from '@mikro-orm/migrations';

export class Migration20250910074830_CreateUsersTable extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `create table "users" ("id" serial primary key, "created_at" timestamptz not null default CURRENT_TIMESTAMP, "updated_at" timestamptz not null default CURRENT_TIMESTAMP, "name" varchar(255) not null, "address" varchar(255) not null, "email" varchar(255) not null);`
    );
    this.addSql(
      `alter table "users" add constraint "users_email_unique" unique ("email");`
    );
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "users" cascade;`);
  }
}
