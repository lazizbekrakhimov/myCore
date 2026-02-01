import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { File } from './entities/file.entity';
import { CoreItem } from '../core-items/entities/core-item.entity';
import { CreateFileDto } from './dto/create-file.dto';
import { FileService } from '../../common/utils/file-service.util';
import {
  findAllFilesByUser,
  findAllFilesWithCoreItem,
  findOneFileWithCoreItem,
} from './dto/file-response.dto';
import { isUuid } from 'src/common/utils/user-validation.util';

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(File)
    private readonly fileRepo: Repository<File>,
    @InjectRepository(CoreItem)
    private readonly coreItemRepo: Repository<CoreItem>,
    private readonly fileService: FileService,
  ) {}

  async create(userId: string, dto: CreateFileDto): Promise<File> {
    const coreItem = await this.coreItemRepo.findOne({
      where: { id: dto.coreItemId, userId },
    });

    if (!coreItem) throw new NotFoundException('CoreItem not found');

    const file = this.fileRepo.create({
      userId,
      coreItemId: dto.coreItemId,
      name: dto.name,
      path: dto.path,
    });

    return this.fileRepo.save(file);
  }

  async findAll(userId: string) {
    return findAllFilesByUser(this.fileRepo, userId);
  }

  async findOne(id: string, userId: string) {
    if (!isUuid(id)) {
      throw new NotFoundException('Invalid file ID format');
    }
    const file = await this.fileRepo.findOne({
      where: { id, userId },
    });
    if (!file) throw new NotFoundException('File not found');
    return findOneFileWithCoreItem(this.fileRepo, id, userId);
  }

  async findByCoreItem(userId: string, coreItemId: string) {
    if (!isUuid(coreItemId)) {
      throw new NotFoundException('Invalid core item ID format');
    }
    return findAllFilesWithCoreItem(
      this.fileRepo,
      this.coreItemRepo,
      coreItemId,
    );
  }

  async remove(id: string, userId: string) {
    if (!isUuid(id)) {
      throw new NotFoundException('Invalid file ID format');
    }
    const file = await this.fileRepo.findOne({
      where: { id, userId },
    });
    if (!file) throw new NotFoundException('File not found');
    await this.fileService.delete(file.path);
    await this.fileRepo.remove(file);
  }
}
