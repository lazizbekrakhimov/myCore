import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LifeAreasController } from './life-areas.controller';
import { LifeAreasService } from './life-areas.service';
import { LifeArea } from './entities/life-area.entity';
import { LifeAreaSeed } from './seeds/life-area.seed';

@Module({
  imports: [TypeOrmModule.forFeature([LifeArea])],
  controllers: [LifeAreasController],
  providers: [LifeAreasService, LifeAreaSeed],
  exports: [LifeAreasService],
})
export class LifeAreasModule {}
