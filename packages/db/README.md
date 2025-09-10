# Database Package (@employee-management/db)

This package manages database entities, migrations, and seeding for the Employee Management system using MikroORM.

## Features

- 🗃️ Database entities definition
- 🔄 Database migrations
- 🌱 Database seeding
- ⚙️ MikroORM configuration

## Structure

```
src/
├── entities/          # Database entities
│   └── user.entity.ts
├── migrations/         # Database migrations (auto-generated)
├── seeders/           # Database seeders
│   ├── database.seeder.ts
│   └── user.seeder.ts
└── index.ts          # Package exports
```

## Environment Variables

Create a `.env` file in your project root with:

```env
DB_NAME=employee_management
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
```

## Available Scripts

### Build & Quality

```bash
# Build TypeScript
pnpm run build

# Check code style
pnpm run lint

# Fix code style
pnpm run lint:fix
```

### Migrations

```bash
# Create new migration with descriptive name
pnpm run migration:create --name=CreateUsersTable

# Run pending migrations
pnpm run migration:up

# Rollback last migration
pnpm run migration:down
```

### Seeding

```bash
# Run all seeders
pnpm run seeder:run

# Run specific seeder
pnpm run seeder:run -- --class=UserSeeder
```

## Usage in Apps

### Basic Usage

```typescript
import { User, mikroOrmConfig } from '@employee-management/db';
import { MikroORM } from '@mikro-orm/core';

// Initialize ORM
const orm = await MikroORM.init(mikroOrmConfig);

// Use entities
const user = orm.em.create(User, {
  name: 'John Doe',
  email: 'john@example.com',
});

await orm.em.persistAndFlush(user);
```

### In NestJS

```typescript
import { User } from '@employee-management/db';
import { MikroOrmModule } from '@mikro-orm/nestjs';

@Module({
  imports: [
    MikroOrmModule.forRoot({
      // Your MikroORM config
      entities: [User],
      // ... other config
    }),
  ],
})
export class AppModule {}
```

## Development Workflow

1. **Create a new entity:**

   ```bash
   # Add entity file in src/entities/
   # Update src/index.ts to export it
   ```

2. **Generate migration with descriptive name:**

   ```bash
   pnpm run migration:create --name=CreateUsersTable
   # or
   pnpm run migration:create --name=AddEmailIndexToUsers
   ```

3. **Run migration:**

   ```bash
   pnpm run migration:up
   ```

4. **Create seeder (optional):**

   ```bash
   # Create seeder file manually in src/seeders/
   # Follow UserSeeder pattern
   ```

5. **Seed database:**
   ```bash
   pnpm run seeder:run
   ```

## Best Practices

- Always create migrations for schema changes
- Keep seeders simple and direct
- Keep seeders idempotent (can be run multiple times)
- Use meaningful names for migrations and seeders
- Test migrations both up and down
- Use environment variables for database configuration

## Available Entities

- **User**: Basic user entity with name and email

## CLI Commands

Available scripts are simplified to focus on core functionality. For additional MikroORM commands, use the CLI directly:

```bash
npx mikro-orm --help
npx mikro-orm schema:create
npx mikro-orm schema:drop
npx mikro-orm migration:list
```

## Troubleshooting

### Migration Issues

- Check database connection
- Ensure all entities are properly exported
- Verify migration configuration in `mikro-orm.config.ts`

### Seeding Issues

- Check seeder file structure
- Verify entity property requirements
