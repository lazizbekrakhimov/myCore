import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { LifeArea } from 'src/modules/life-areas/entities/life-area.entity';
import { LifeAreaKey } from 'src/common/enums/life-area.enum';

@Injectable()
export class LifeAreaSeed implements OnModuleInit {
  private readonly logger = new Logger(LifeAreaSeed.name);

  constructor(private readonly dataSource: DataSource) {}

  async onModuleInit() {
    const repo = this.dataSource.getRepository(LifeArea);

    const areas = [
      { key: LifeAreaKey.WORK, title: 'Work & Career' },
      { key: LifeAreaKey.STUDY, title: 'Study & Learning' },
      { key: LifeAreaKey.PERSONAL, title: 'Personal Development' },
      { key: LifeAreaKey.HEALTH, title: 'Health & Fitness' },
      { key: LifeAreaKey.FINANCE, title: 'Finance & Money' },
    ];

    for (const area of areas) {
      const exists = await repo.findOne({ where: { key: area.key } });

      if (!exists) {
        await repo.save(repo.create(area));
        this.logger.log(`Inserted ${area.key}`);
      }
    }
  }
}
