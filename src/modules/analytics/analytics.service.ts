import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Analytics } from './entities/analytics.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(Analytics)
    private readonly analyticsRepository: Repository<Analytics>,
  ) {}

  async getStatsByLifeArea(userId: string, lifeAreaId: string): Promise<any> {
    const stats = await this.analyticsRepository
      .createQueryBuilder('analytics')
      .select('analytics.metric', 'metric')
      .addSelect('COUNT(*)', 'count')
      .addSelect('SUM(analytics.value)', 'total')
      .where('analytics.userId = :userId', { userId })
      .andWhere('analytics.lifeAreaId = :lifeAreaId', { lifeAreaId })
      .groupBy('analytics.metric')
      .getRawMany();

    return stats;
  }

  async getStatsByDateRange(
    userId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<Analytics[]> {
    return this.analyticsRepository.find({
      where: {
        userId,
        recordedAt: Between(startDate, endDate),
      },
      relations: ['lifeArea'],
      order: { recordedAt: 'DESC' },
    });
  }

  async getSummary(userId: string): Promise<any> {
    const summary = await this.analyticsRepository
      .createQueryBuilder('analytics')
      .leftJoinAndSelect('analytics.lifeArea', 'lifeArea')
      .select('lifeArea.title', 'lifeAreaTitle')
      .addSelect('analytics.metric', 'metric')
      .addSelect('COUNT(*)', 'totalActions')
      .addSelect('SUM(analytics.value)', 'totalValue')
      .where('analytics.userId = :userId', { userId })
      .groupBy('lifeArea.id')
      .addGroupBy('analytics.metric')
      .addGroupBy('lifeArea.title')
      .getRawMany();

    return summary;
  }
}
