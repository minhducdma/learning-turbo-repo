import { Migration } from '@mikro-orm/migrations';

export class Migration20250925070542_CreateDepartmentsAndUserDepartmentRelation extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `create table "departments" ("id" serial primary key, "name" varchar(100) not null, "description" varchar(255) null, "created_at" timestamptz not null default CURRENT_TIMESTAMP, "updated_at" timestamptz not null default CURRENT_TIMESTAMP);`
    );

    this.addSql(`alter table "users" add column "department_id" int null;`);
    this.addSql(
      `alter table "users" add constraint "users_department_id_foreign" foreign key ("department_id") references "departments" ("id") on update set null on delete set null;`
    );
  }

  override async down(): Promise<void> {
    this.addSql(
      `alter table "users" drop constraint "users_department_id_foreign";`
    );

    this.addSql(`drop table if exists "departments" cascade;`);

    this.addSql(`alter table "users" drop column "department_id";`);
  }
}
