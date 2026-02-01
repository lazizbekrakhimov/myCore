import { CoreItem } from '../entities/core-item.entity';
import { Repository, FindManyOptions, FindOneOptions } from 'typeorm';

export const coreItemRelations = { lifeArea: true };

export const coreItemSelect = {
  id: true,
  type: true,
  title: true,
  description: true,
  status: true,
  priority: true,
  dueAt: true,
  lifeArea: {
    key: true,
    title: true,
  },
};

export async function findAllCoreItems(
  repo: Repository<CoreItem>,
  where: any,
  order: any = { createdAt: 'DESC' },
) {
  const options: FindManyOptions<CoreItem> = {
    where,
    relations: coreItemRelations,
    select: coreItemSelect,
    order,
  };

  return repo.find(options);
}

export async function findOneCoreItem(repo: Repository<CoreItem>, where: any) {
  const options: FindOneOptions<CoreItem> = {
    where,
    relations: coreItemRelations,
    select: coreItemSelect,
  };

  return repo.findOne(options);
}
