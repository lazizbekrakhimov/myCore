import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/common/utils/base-entity.util';
import { UserRole } from 'src/common/enums/role.enum';
import { Exclude } from 'class-transformer';
import { CoreItem } from '../../core-items/entities/core-item.entity';
import { File } from '../../files/entities/file.entity';
import { Reminder } from '../../reminders/entities/reminder.entity';
import { Analytics } from '../../analytics/entities/analytics.entity';

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ length: 255 })
  @Exclude()
  password: string;

  @Column({ length: 100 })
  name: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: UserRole.PERSONAL,
  })
  role: UserRole;

  @OneToMany(() => CoreItem, (coreItem) => coreItem.user)
  coreItems: CoreItem[];

  @OneToMany(() => File, (file) => file.user)
  files: File[];

  @OneToMany(() => Reminder, (reminder) => reminder.user)
  reminders: Reminder[];

  @OneToMany(() => Analytics, (analytics) => analytics.user)
  analytics: Analytics[];
}
