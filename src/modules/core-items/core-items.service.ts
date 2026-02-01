import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { CoreItem } from './entities/core-item.entity';
import { CreateCoreItemDto } from './dto/create-core-item.dto';
import { UpdateCoreItemDto } from './dto/update-core-item.dto';
import { Analytics } from '../analytics/entities/analytics.entity';
import { CoreItemStatus, CoreItemType } from 'src/common/enums/core-item.enum';
import {
  findAllCoreItems,
  findOneCoreItem,
} from './dto/core-item-response.dto';
import { isUuid } from 'src/common/utils/user-validation.util';

@Injectable()
export class CoreItemsService {
  constructor(
    @InjectRepository(CoreItem)
    private readonly coreItemRepository: Repository<CoreItem>,
    private readonly dataSource: DataSource,
  ) {}

  async create(userId: string, createDto: CreateCoreItemDto) {
    const item = this.coreItemRepository.create({
      ...createDto,
      userId,
      status: createDto.status || CoreItemStatus.ACTIVE,
    });

    const saved = await this.coreItemRepository.save(item);

    return findOneCoreItem(this.coreItemRepository, { id: saved.id });
  }

  async findAll(userId: string, type?: CoreItemType) {
    const where: any = { userId };
    if (type) where.type = type;

    return findAllCoreItems(this.coreItemRepository, where);
  }

  async findOne(id: string, userId: string) {
    if (!isUuid(id)) {
      throw new ForbiddenException('Invalid core item ID');
    }
    const item = await findOneCoreItem(this.coreItemRepository, { id, userId });
    if (!item) throw new NotFoundException('Core item not found');
    return item;
  }

  async update(id: string, userId: string, updateDto: UpdateCoreItemDto) {
    if (!isUuid(id)) {
      throw new ForbiddenException('Invalid core item ID');
    }
    const item = await this.coreItemRepository.findOne({
      where: { id, userId },
    });
    if (!item) throw new NotFoundException('Core item not found');

    const wasCompleted = item.status === CoreItemStatus.COMPLETED;
    Object.assign(item, updateDto);

    const updatedItem = await this.dataSource.transaction(async (manager) => {
      const saved = await manager.save(CoreItem, item);

      if (!wasCompleted && updateDto.status === CoreItemStatus.COMPLETED) {
        const analytics = manager.create(Analytics, {
          userId,
          lifeAreaId: item.lifeAreaId,
          metric: 'completion',
          value: 1,
          recordedAt: new Date(),
        });
        await manager.save(Analytics, analytics);
      }

      return saved;
    });

    return findOneCoreItem(this.coreItemRepository, { id: updatedItem.id });
  }

  async remove(id: string, userId: string) {
    if (!isUuid(id)) {
      throw new ForbiddenException('Invalid core item ID');
    }
    const item = await this.coreItemRepository.findOne({
      where: { id, userId },
    });
    if (!item) throw new NotFoundException('Core item not found');
    await this.coreItemRepository.remove(item);
  }
}
