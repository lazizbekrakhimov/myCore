import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HabitLogsController } from './habit-logs.controller';
import { HabitLogsService } from './habit-logs.service';
import { HabitLog } from './entities/habit-log.entity';
import { CoreItem } from '../core-items/entities/core-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([HabitLog, CoreItem])],
  controllers: [HabitLogsController],
  providers: [HabitLogsService],
})
export class HabitLogsModule {}
