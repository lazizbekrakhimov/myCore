import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HabitLog } from './entities/habit-log.entity';
import { CoreItem } from '../core-items/entities/core-item.entity';
import { CreateHabitLogDto } from './dto/create-habit-log.dto';
import {
  findAllHabitLogsWithCoreItem,
  findOneHabitLogWithCoreItem,
} from './dto/habit-log-response.dto';
import { isUuid } from 'src/common/utils/user-validation.util';

@Injectable()
export class HabitLogsService {
  constructor(
    @InjectRepository(HabitLog)
    private readonly habitLogRepository: Repository<HabitLog>,
    @InjectRepository(CoreItem)
    private readonly coreItemRepository: Repository<CoreItem>,
  ) {}

  async create(
    userId: string,
    createHabitLogDto: CreateHabitLogDto,
  ): Promise<HabitLog> {
    const coreItem = await this.coreItemRepository.findOne({
      where: { id: createHabitLogDto.coreItemId, userId },
    });

    if (!coreItem) throw new NotFoundException('Habit not found');
    if (coreItem.type !== 'habit')
      throw new ForbiddenException('Core item is not a habit');

    const habitLog = this.habitLogRepository.create({
      coreItemId: createHabitLogDto.coreItemId,
      loggedAt: createHabitLogDto.loggedAt || new Date(),
    });

    const saved = await this.habitLogRepository.save(habitLog);

    const habitLogWithCoreItem = await findOneHabitLogWithCoreItem(
      this.habitLogRepository,
      saved.id,
    );
    if (!habitLogWithCoreItem)
      throw new NotFoundException('Habit log not found');

    return habitLogWithCoreItem;
  }

  async findAll(userId: string): Promise<HabitLog[]> {
    return findAllHabitLogsWithCoreItem(this.habitLogRepository, userId);
  }

  async findByHabit(userId: string, coreItemId: string): Promise<HabitLog[]> {
    if (!isUuid(coreItemId)) {
      throw new NotFoundException('Invalid core item ID format');
    }
    const coreItem = await this.coreItemRepository.findOne({
      where: { id: coreItemId, userId },
    });

    if (!coreItem) throw new NotFoundException('Habit not found');

    return findAllHabitLogsWithCoreItem(this.habitLogRepository, coreItemId);
  }

  async remove(id: string, userId: string): Promise<void> {
    if (!isUuid(id)) {
      throw new NotFoundException('Invalid habit log ID format');
    }
    const habitLog = await findOneHabitLogWithCoreItem(
      this.habitLogRepository,
      id,
    );

    if (!habitLog) throw new NotFoundException('Habit log not found');
    if (habitLog.coreItem.userId !== userId)
      throw new ForbiddenException('You can only delete your own habit logs');

    await this.habitLogRepository.remove(habitLog);
  }
}
