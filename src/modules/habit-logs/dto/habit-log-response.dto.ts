import { HabitLog } from '../entities/habit-log.entity';
import { Repository, FindManyOptions, FindOneOptions } from 'typeorm';

export const habitLogSelect = {
  id: true,
  loggedAt: true,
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

export async function findAllHabitLogsWithCoreItem(
  habitLogRepo: Repository<HabitLog>,
  userId: string,
) {
  return habitLogRepo.find({
    where: { coreItem: { userId } },
    relations: { coreItem: true },
    order: { loggedAt: 'DESC' },
  });
}

export async function findOneHabitLogWithCoreItem(
  repo: Repository<HabitLog>,
  id: string,
) {
  return repo.findOne({
    where: { id },
    relations: { coreItem: true },
    select: habitLogSelect,
  });
}
