import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { CoreItem } from '../../core-items/entities/core-item.entity';
import { LifeAreaKey } from 'src/common/enums/life-area.enum';

@Entity('life_areas')
export class LifeArea {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 30, unique: true })
  key: LifeAreaKey;

  @Column({ length: 100 })
  title: string;

  @OneToMany(() => CoreItem, (coreItem) => coreItem.lifeArea)
  coreItems: CoreItem[];
}
