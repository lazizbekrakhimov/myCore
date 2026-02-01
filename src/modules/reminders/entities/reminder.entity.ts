import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/common/utils/base-entity.util';
import { User } from '../../users/entities/user.entity';
import { CoreItem } from '../../core-items/entities/core-item.entity';

@Entity('reminders')
export class Reminder extends BaseEntity {
  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'core_item_id' })
  coreItemId: string;

  @Column({ name: 'remind_at', type: 'timestamp' })
  remindAt: Date;

  @Column({ default: false })
  sent: boolean;

  @ManyToOne(() => User, (user) => user.reminders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => CoreItem, (coreItem) => coreItem.reminders, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'core_item_id' })
  coreItem: CoreItem;
}
