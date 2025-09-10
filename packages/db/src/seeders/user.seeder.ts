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

    // Create some sample users
    const sampleUsers = [
      { name: 'John Doe', email: 'john.doe@example.com' },
      { name: 'Jane Smith', email: 'jane.smith@example.com' },
      { name: 'Mike Johnson', email: 'mike.johnson@example.com' },
      { name: 'Sarah Wilson', email: 'sarah.wilson@example.com' },
      { name: 'David Brown', email: 'david.brown@example.com' },
    ];

    sampleUsers.forEach(userData => {
      em.create(User, userData);
    });

    console.log('Created admin, test user and 5 sample users');

    return Promise.resolve();
  }
}
