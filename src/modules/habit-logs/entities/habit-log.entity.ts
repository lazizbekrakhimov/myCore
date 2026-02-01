import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/common/utils/base-entity.util';
import { CoreItem } from 'src/modules/core-items/entities/core-item.entity';

@Entity('habit_logs')
export class HabitLog extends BaseEntity {
  @Column({ name: 'core_item_id' })
  coreItemId: string;

  @Column({ name: 'logged_at', type: 'date' })
  loggedAt: Date;

  @ManyToOne(() => CoreItem, (coreItem) => coreItem.habitLogs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'core_item_id' })
  coreItem: CoreItem;
}
