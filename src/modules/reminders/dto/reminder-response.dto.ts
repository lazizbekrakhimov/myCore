import { LessThanOrEqual, Repository } from 'typeorm';
import { Reminder } from '../entities/reminder.entity';

export const reminderSelect = {
  id: true,
  remindAt: true,
  sent: true,
  createdAt: true,
  coreItem: {
    id: true,
    userId: true,
    type: true,
    title: true,
    description: true,
    status: true,
    priority: true,
    dueAt: true,
  },
};

export async function findAllRemindersWithCoreItem(
  repo: Repository<Reminder>,
  userId: string,
) {
  return repo.find({
    where: { userId },
    relations: { coreItem: true },
    select: reminderSelect,
    order: { remindAt: 'DESC' },
  });
}

export async function findOneReminderWithCoreItem(
  repo: Repository<Reminder>,
  id: string,
  userId: string,
) {
  return repo.findOne({
    where: { id, userId },
    relations: { coreItem: true },
    select: reminderSelect,
  });
}

export async function findPendingReminders(
  repo: Repository<Reminder>,
  userId: string,
) {
  return repo.find({
    where: {
      userId,
      sent: false,
      remindAt: LessThanOrEqual(new Date()),
    },
    relations: { coreItem: true },
    select: reminderSelect,
    order: { remindAt: 'ASC' },
  });
}
