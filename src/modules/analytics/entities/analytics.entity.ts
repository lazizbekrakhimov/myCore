import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/common/utils/base-entity.util';
import { User } from '../../users/entities/user.entity';
import { LifeArea } from '../../life-areas/entities/life-area.entity';

@Entity('analytics')
export class Analytics extends BaseEntity {
  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'life_area_id' })
  lifeAreaId: string;

  @Column({ length: 50 })
  metric: string;

  @Column({ type: 'int' })
  value: number;

  @Column({ name: 'recorded_at', type: 'timestamp' })
  recordedAt: Date;

  @ManyToOne(() => User, (user) => user.analytics, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => LifeArea)
  @JoinColumn({ name: 'life_area_id' })
  lifeArea: LifeArea;
}
