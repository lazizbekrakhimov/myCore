import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoreItemsController } from './core-items.controller';
import { CoreItemsService } from './core-items.service';
import { CoreItem } from './entities/core-item.entity';
import { Analytics } from '../analytics/entities/analytics.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CoreItem, Analytics])],
  controllers: [CoreItemsController],
  providers: [CoreItemsService],
})
export class CoreItemsModule {}
