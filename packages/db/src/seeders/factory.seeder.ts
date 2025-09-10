import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { UserFactory } from '../factories/user.factory';

export class FactorySeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    // Create 10 sample users using factory
    const userFactory = new UserFactory(em);
    await userFactory.create(10);

    console.log('Created 10 users using factory');
  }
}
