import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Res,
  Query,
} from '@nestjs/common';
import express from 'express';
import { CoreItemsService } from './core-items.service';
import { CreateCoreItemDto } from './dto/create-core-item.dto';
import { UpdateCoreItemDto } from './dto/update-core-item.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { successRes } from 'src/common/utils/response.util';
import { CoreItemType } from 'src/common/enums/core-item.enum';

@Controller('core-items')
@UseGuards(JwtAuthGuard)
export class CoreItemsController {
  constructor(private readonly coreItemsService: CoreItemsService) {}

  @Post()
  async create(
    @CurrentUser() user: User,
    @Body() createCoreItemDto: CreateCoreItemDto,
    @Res() res: express.Response,
  ) {
    const coreItem = await this.coreItemsService.create(
      user.id,
      createCoreItemDto,
    );
    return successRes(res, coreItem, 201);
  }

  @Get()
  async findAll(
    @CurrentUser() user: User,
    @Query('type') type: CoreItemType,
    @Res() res: express.Response,
  ) {
    const coreItems = await this.coreItemsService.findAll(user.id, type);
    return successRes(res, coreItems);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    const coreItem = await this.coreItemsService.findOne(id, user.id);
    return successRes(res, coreItem);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Body() updateCoreItemDto: UpdateCoreItemDto,
    @Res() res: express.Response,
  ) {
    const coreItem = await this.coreItemsService.update(
      id,
      user.id,
      updateCoreItemDto,
    );
    return successRes(res, coreItem);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    await this.coreItemsService.remove(id, user.id);
    return successRes(res, {});
  }
}
