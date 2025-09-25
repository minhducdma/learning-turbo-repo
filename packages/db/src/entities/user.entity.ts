import { Entity, ManyToOne, PrimaryKey, Property } from '@mikro-orm/core';

import { Department } from './department.entity';

@Entity({ tableName: 'users' })
export class User {
  @PrimaryKey()
  id!: number;

  @Property({ type: 'datetime', defaultRaw: 'CURRENT_TIMESTAMP' })
  createdAt?: Date = new Date();

  @Property({
    type: 'datetime',
    defaultRaw: 'CURRENT_TIMESTAMP',
    onUpdate: () => new Date(),
  })
  updatedAt?: Date = new Date();

  @Property()
  name!: string;

  @Property({ unique: true })
  email!: string;

  @Property()
  passwordHash!: string;

  @ManyToOne({
    entity: () => Department,
    nullable: true,
    fieldName: 'department_id',
    updateRule: 'set null',
    deleteRule: 'set null',
  })
  department?: Department | null;
}
