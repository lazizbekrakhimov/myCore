import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LifeArea } from './entities/life-area.entity';
import { LifeAreaKey } from 'src/common/enums/life-area.enum';

@Injectable()
export class LifeAreasService {
  constructor(
    @InjectRepository(LifeArea)
    private readonly lifeAreaRepository: Repository<LifeArea>,
  ) {}

  async findAll(): Promise<LifeArea[]> {
    return this.lifeAreaRepository.find({
      order: { key: 'ASC' },
    });
  }

  async findOne(id: string): Promise<LifeArea> {
    const lifeArea = await this.lifeAreaRepository.findOne({
      where: { id },
    });

    if (!lifeArea) {
      throw new NotFoundException('Life area not found');
    }

    return lifeArea;
  }
}
