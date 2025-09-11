import { defineConfig } from '@mikro-orm/core';
import { Migrator } from '@mikro-orm/migrations';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { SeedManager } from '@mikro-orm/seeder';
import path from 'path';

export default defineConfig({
  // Database connection
  driver: PostgreSqlDriver,
  dbName: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,

  // Entity discovery
  entities: [path.join(__dirname, 'src/entities/**/*.js')],
  entitiesTs: [path.join(__dirname, '../src/entities/**/*.ts')],

  // Extensions
  extensions: [Migrator, SeedManager],

  // Migration configuration
  migrations: {
    tableName: 'mikro_orm_migrations',
    path: path.join(__dirname, 'migrations'),
    pathTs: path.join(__dirname, '../src/migrations'),
    glob: '!(*.d).{js,ts}',
    transactional: true,
    disableForeignKeys: true,
    allOrNothing: true,
    dropTables: true,
    safe: false,
    snapshot: true,
    emit: 'ts',
  },

  // Seeder configuration
  seeder: {
    path: path.join(__dirname, 'seeders'),
    pathTs: path.join(__dirname, '../src/seeders'),
    defaultSeeder: 'DatabaseSeeder',
    glob: '!(*.d).{js,ts}',
    emit: 'ts',
  },

  // Debug and logging
  debug: true,

  // Schema options
  schemaGenerator: {
    disableForeignKeys: true,
    createForeignKeyConstraints: true,
    ignoreSchema: [],
  },
});
