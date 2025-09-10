import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { UserSeeder } from './user.seeder';

export class DatabaseSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    // Call specific seeders
    await this.call(em, [UserSeeder]);

    console.log('Database seeded successfully with all data!');
  }
}
