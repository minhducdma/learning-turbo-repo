#!/usr/bin/env ts-node

import { MikroORM } from '@mikro-orm/core';
import mikroOrmConfig from '../../mikro-orm.config';
import { DatabaseSeeder } from '../seeders/database.seeder';

/**
 * Script to seed the database with sample data
 */
async function seedDatabase() {
  const orm = await MikroORM.init(mikroOrmConfig);

  try {
    console.log('Seeding database...');
    const seeder = orm.getSeeder();
    await seeder.seed(DatabaseSeeder);

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await orm.close();
  }
}

if (require.main === module) {
  seedDatabase().catch(console.error);
}

export { seedDatabase };
