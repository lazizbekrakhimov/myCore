import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reminder } from './entities/reminder.entity';
import { CoreItem } from '../core-items/entities/core-item.entity';
import { CreateReminderDto } from './dto/create-reminder.dto';
import {
  findAllRemindersWithCoreItem,
  findOneReminderWithCoreItem,
  findPendingReminders,
} from './dto/reminder-response.dto';
import { isUuid } from 'src/common/utils/user-validation.util';

@Injectable()
export class RemindersService {
  constructor(
    @InjectRepository(Reminder)
    private readonly reminderRepository: Repository<Reminder>,
    @InjectRepository(CoreItem)
    private readonly coreItemRepository: Repository<CoreItem>,
  ) {}

  async create(
    userId: string,
    createReminderDto: CreateReminderDto,
  ): Promise<Reminder> {
    const coreItem = await this.coreItemRepository.findOne({
      where: { id: createReminderDto.coreItemId, userId },
    });
    if (!coreItem) throw new NotFoundException('Core item not found');

    const reminder = this.reminderRepository.create({
      userId,
      coreItemId: createReminderDto.coreItemId,
      remindAt: createReminderDto.remindAt,
    });

    const saved = await this.reminderRepository.save(reminder);

    const reminderWithCoreItem = await findOneReminderWithCoreItem(
      this.reminderRepository,
      saved.id,
      userId,
    );

    if (!reminderWithCoreItem)
      throw new NotFoundException('Reminder not found');
    return reminderWithCoreItem;
  }

  async findAll(userId: string): Promise<Reminder[]> {
    return findAllRemindersWithCoreItem(this.reminderRepository, userId);
  }

  async findPending(userId: string): Promise<Reminder[]> {
    return findPendingReminders(this.reminderRepository, userId);
  }

  async findOne(id: string, userId: string): Promise<Reminder> {
    if (!isUuid(id)) {
      throw new NotFoundException('Invalid reminder ID format');
    }
    const reminder = await findOneReminderWithCoreItem(
      this.reminderRepository,
      id,
      userId,
    );
    if (!reminder) throw new NotFoundException('Reminder not found');
    return reminder;
  }

  async markAsSent(id: string, userId: string): Promise<Reminder> {
    if (!isUuid(id)) {
      throw new NotFoundException('Invalid reminder ID format');
    }
    const reminder = await this.findOne(id, userId);
    reminder.sent = true;
    return this.reminderRepository.save(reminder);
  }

  async remove(id: string, userId: string): Promise<void> {
    if (!isUuid(id)) {
      throw new NotFoundException('Invalid reminder ID format');
    }
    const reminder = await findOneReminderWithCoreItem(
      this.reminderRepository,
      id,
      userId,
    );
    if (!reminder) throw new NotFoundException('Reminder not found');
    await this.reminderRepository.remove(reminder);
  }
}
