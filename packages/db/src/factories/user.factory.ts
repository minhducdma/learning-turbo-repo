import { Factory } from '@mikro-orm/seeder';
import { User } from '../entities/user.entity';

export class UserFactory extends Factory<User> {
  model = User;

  definition(): Partial<User> {
    const names = [
      'John Doe',
      'Jane Smith',
      'Mike Johnson',
      'Sarah Wilson',
      'David Brown',
      'Lisa Davis',
      'Chris Miller',
      'Emma Wilson',
      'Tom Anderson',
      'Anna Taylor',
    ];

    const domains = ['example.com', 'test.com', 'demo.org'];
    const randomName =
      names[Math.floor(Math.random() * names.length)] || 'Default User';
    const randomDomain =
      domains[Math.floor(Math.random() * domains.length)] || 'example.com';
    const timestamp = Date.now();

    return {
      name: randomName,
      email: `${randomName.toLowerCase().replace(' ', '.')}.${timestamp}@${randomDomain}`,
    };
  }
}
