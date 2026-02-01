import { Controller, Get, Param, UseGuards, Res } from '@nestjs/common';
import express from 'express';
import { LifeAreasService } from './life-areas.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { successRes } from 'src/common/utils/response.util';

@Controller('life-areas')
@UseGuards(JwtAuthGuard)
export class LifeAreasController {
  constructor(private readonly lifeAreasService: LifeAreasService) {}

  @Get()
  async findAll(@Res() res: express.Response) {
    const lifeAreas = await this.lifeAreasService.findAll();
    return successRes(res, lifeAreas);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Res() res: express.Response) {
    const lifeArea = await this.lifeAreasService.findOne(id);
    return successRes(res, lifeArea);
  }
}
