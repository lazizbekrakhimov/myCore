import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Res,
  Query,
} from '@nestjs/common';
import express from 'express';
import { HabitLogsService } from './habit-logs.service';
import { CreateHabitLogDto } from './dto/create-habit-log.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { successRes } from 'src/common/utils/response.util';

@Controller('habit-logs')
@UseGuards(JwtAuthGuard)
export class HabitLogsController {
  constructor(private readonly habitLogsService: HabitLogsService) {}

  @Post()
  async create(
    @CurrentUser() user: User,
    @Body() createHabitLogDto: CreateHabitLogDto,
    @Res() res: express.Response,
  ) {
    const habitLog = await this.habitLogsService.create(
      user.id,
      createHabitLogDto,
    );
    return successRes(res, habitLog, 201);
  }

  @Get()
  async find(
    @CurrentUser() user: User,
    @Res() res: express.Response,
    @Query() query: { coreItemId?: string },
  ) {
    const { coreItemId } = query;

    const logs = coreItemId
      ? await this.habitLogsService.findByHabit(user.id, coreItemId)
      : await this.habitLogsService.findAll(user.id);

    return successRes(res, logs);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    await this.habitLogsService.remove(id, user.id);
    return successRes(res, {});
  }
}
