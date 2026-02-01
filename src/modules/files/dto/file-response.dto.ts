import { CoreItem } from 'src/modules/core-items/entities/core-item.entity';
import { File } from '../entities/file.entity';
import { Repository } from 'typeorm';

export const fileSelect = {
  id: true,
  name: true,
  path: true,
  createdAt: true,
};

export const coreItemSelect = {
  id: true,
  type: true,
  title: true,
  description: true,
  status: true,
  priority: true,
  dueAt: true,
};

export async function findAllFilesWithCoreItem(
  fileRepo: Repository<File>,
  coreItemRepository: Repository<CoreItem>,
  coreItemId: string,
) {
  return fileRepo.find({
    where: { coreItem: { id: coreItemId } },
    relations: { coreItem: true },
    select: {
      ...fileSelect,
      coreItem: coreItemSelect,
    },
    order: { createdAt: 'DESC' },
  });
}

export async function findOneFileWithCoreItem(
  fileRepo: Repository<File>,
  id: string,
  userId: string,
) {
  return fileRepo.findOne({
    where: { id, userId },
    relations: { coreItem: true },
    select: {
      ...fileSelect,
      coreItem: coreItemSelect,
    },
  });
}

export async function findAllFilesByUser(
  fileRepo: Repository<File>,
  userId: string,
) {
  return fileRepo.find({
    where: { userId },
    relations: { coreItem: true },
    select: {
      ...fileSelect,
      coreItem: coreItemSelect,
    },
    order: { createdAt: 'DESC' },
  });
}
