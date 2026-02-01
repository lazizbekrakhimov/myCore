import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Reminder } from '../../reminders/entities/reminder.entity';
import { User } from '../../users/entities/user.entity';
import { LifeArea } from '../../life-areas/entities/life-area.entity';
import { HabitLog } from '../../habit-logs/entities/habit-log.entity';
import { File } from '../../files/entities/file.entity';
import { BaseEntity } from 'src/common/utils/base-entity.util';
import { CoreItemStatus, CoreItemType } from 'src/common/enums/core-item.enum';

@Entity('core_items')
export class CoreItem extends BaseEntity {
  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'life_area_id' })
  lifeAreaId: string;

  @Column({ length: 30 })
  type: CoreItemType;

  @Column({ length: 255 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ length: 30, nullable: true })
  status: CoreItemStatus;

  @Column({ type: 'int', nullable: true })
  priority: number;

  @Column({ name: 'due_at', type: 'timestamp', nullable: true })
  dueAt: Date;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => LifeArea, (lifeArea) => lifeArea.coreItems)
  @JoinColumn({ name: 'life_area_id' })
  lifeArea: LifeArea;

  @OneToMany(() => HabitLog, (log) => log.coreItem)
  habitLogs: HabitLog[];

  @OneToMany(() => File, (file) => file.coreItem)
  files: File[];

  @OneToMany(() => Reminder, (reminder) => reminder.coreItem)
  reminders: Reminder[];
}
