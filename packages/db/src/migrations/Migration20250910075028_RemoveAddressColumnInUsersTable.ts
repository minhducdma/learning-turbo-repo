import { Migration } from '@mikro-orm/migrations';

export class Migration20250910075028_RemoveAddressColumnInUsersTable extends Migration {
  override async up(): Promise<void> {
    this.addSql(`alter table "users" drop column "address";`);
  }

  override async down(): Promise<void> {
    this.addSql(
      `alter table "users" add column "address" varchar(255) not null;`
    );
  }
}
