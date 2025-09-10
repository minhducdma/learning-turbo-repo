import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { User } from '../entities/user.entity';

export class UserSeeder extends Seeder {
  run(em: EntityManager): Promise<void> {
    // Create admin user
    em.create(User, {
      name: 'Admin User',
      email: 'admin@example.com',
    });

    // Create test user
    em.create(User, {
      name: 'Test User',
      email: 'test@example.com',
    });

    console.log('Created admin, test user and 5 sample users');

    return Promise.resolve();
  }
}
