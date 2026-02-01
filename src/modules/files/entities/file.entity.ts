import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/common/utils/base-entity.util';
import { User } from '../../users/entities/user.entity';
import { CoreItem } from '../../core-items/entities/core-item.entity';

@Entity('files')
export class File extends BaseEntity {
  @Column({ name: 'user_id' })
  userId: string;

  @Column({ name: 'core_item_id' })
  coreItemId: string;

  @Column({ length: 255 })
  name: string;

  @Column({ length: 500 })
  path: string;

  @ManyToOne(() => User, (user) => user.files, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => CoreItem, (coreItem) => coreItem.files, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'core_item_id' })
  coreItem: CoreItem;
}
