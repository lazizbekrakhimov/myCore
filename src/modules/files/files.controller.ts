import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Res,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FilesService } from './files.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import express from 'express';
import { FileService } from '../../common/utils/file-service.util';
import { successRes } from 'src/common/utils/response.util';

@Controller('files')
@UseGuards(JwtAuthGuard)
export class FilesController {
  constructor(
    private readonly filesService: FilesService,
    private readonly fileService: FileService,
  ) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser() user: User,
    @Body('coreItemId') coreItemId: string,
    @Res() res: express.Response,
  ) {
    const path = await this.fileService.upload(file);

    const saved = await this.filesService.create(user.id, {
      coreItemId,
      name: file.originalname,
      path,
    });

    return successRes(res, saved, 201);
  }

  @Get('by-core-item/:coreItemId')
  async getByCoreItemId(
    @Param('coreItemId') coreItemId: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    const files = await this.filesService.findByCoreItem(user.id, coreItemId);
    return successRes(res, files);
  }

  @Get()
  async findAll(@CurrentUser() user: User, @Res() res: express.Response) {
    const files = await this.filesService.findAll(user.id);
    return successRes(res, files);
  }

  @Get(':id')
  async getById(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    const file = await this.filesService.findOne(id, user.id);
    return successRes(res, file);
  }

  @Delete(':id')
  async delete(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Res() res: express.Response,
  ) {
    await this.filesService.remove(id, user.id);
    return successRes(res, {});
  }
}
