import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Res,
  Patch,
} from '@nestjs/common';
import express from 'express';
import { RemindersService } from './reminders.service';
import { CreateReminderDto } from './dto/create-reminder.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { successRes } from 'src/common/utils/response.util';

@Controller('reminders')
@UseGuards(JwtAuthGuard)
export class RemindersController {
  constructor(private readonly remindersService: RemindersService) {}

  @Post()
  async create(
    @CurrentUser() user: User,
    @Body() createReminderDto: CreateReminderDto,
    @Res() res: express.Response,
  ) {
    const reminder = await this.remindersService.create(
      user.id,
      createReminderDto,
    );
    return successRes(res, reminder, 201);
  }

  @Get()
  async findAll(@CurrentUser() user: User, @Res() res: express.Response) {
    const reminders = await this.remindersService.findAll(user.id);
    return successRes(res, reminders);
  }

  @Get('pending')
  async findPending(@CurrentUser() user: User, @Res() res: express.Response) {
    const reminders = await this.remindersService.findPending(user.id);
    return successRes(res, reminders);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    const reminder = await this.remindersService.findOne(id, user.id);
    return successRes(res, reminder);
  }

  @Patch(':id/mark-sent')
  async markAsSent(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    const updatedReminder = await this.remindersService.markAsSent(id, user.id);
    return successRes(res, updatedReminder);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    await this.remindersService.remove(id, user.id);
    return successRes(res, {});
  }
}
