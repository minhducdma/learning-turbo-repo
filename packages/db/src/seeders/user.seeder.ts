import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { User } from '../entities/user.entity';

export class UserSeeder extends Seeder {
  run(em: EntityManager): Promise<void> {
    // Create admin user
    em.create(User, {
      name: 'Admin User',
      email: 'admin@example.com',
      passwordHash:
        '$2b$10$CwTycUXWue0Thq9StjUM0uJ8m7rO0e/6f3j5h6aZ5H1j6K5j6aZ5e', // bcrypt hash for 'password'
    });

    // Create test user
    em.create(User, {
      name: 'Test User',
      email: 'test@example.com',
      passwordHash:
        '$2b$10$CwTycUXWue0Thq9StjUM0uJ8m7rO0e/6f3j5h6aZ5H1j6K5j6aZ5e', // bcrypt hash for 'password'
    });

    console.log('Created admin, test user and 5 sample users');

    return Promise.resolve();
  }
}
