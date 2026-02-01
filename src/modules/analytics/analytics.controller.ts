import { Controller, Get, Query, UseGuards, Res } from '@nestjs/common';
import express from 'express';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { successRes } from 'src/common/utils/response.util';

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('summary')
  async getSummary(@CurrentUser() user: User, @Res() res: express.Response) {
    const summary = await this.analyticsService.getSummary(user.id);
    return successRes(res, summary);
  }

  @Get('by-life-area')
  async getStatsByLifeArea(
    @CurrentUser() user: User,
    @Query('lifeAreaId') lifeAreaId: string,
    @Res() res: express.Response,
  ) {
    const stats = await this.analyticsService.getStatsByLifeArea(
      user.id,
      lifeAreaId,
    );
    return successRes(res, stats);
  }

  @Get('by-date-range')
  async getStatsByDateRange(
    @CurrentUser() user: User,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
    @Res() res: express.Response,
  ) {
    const stats = await this.analyticsService.getStatsByDateRange(
      user.id,
      new Date(startDate),
      new Date(endDate),
    );
    return successRes(res, stats);
  }
}
