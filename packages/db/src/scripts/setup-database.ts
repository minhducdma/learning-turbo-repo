#!/usr/bin/env ts-node

import { MikroORM } from '@mikro-orm/core';
import mikroOrmConfig from '../../mikro-orm.config';

/**
 * Script to create database schema and run initial migration
 */
async function setupDatabase() {
  const orm = await MikroORM.init(mikroOrmConfig);

  try {
    console.log('Creating database schema...');
    const generator = orm.getSchemaGenerator();
    await generator.createSchema();

    console.log('✅ Database schema created successfully!');
  } catch (error) {
    console.error('❌ Error creating database schema:', error);
  } finally {
    await orm.close();
  }
}

if (require.main === module) {
  setupDatabase().catch(console.error);
}

export { setupDatabase };
