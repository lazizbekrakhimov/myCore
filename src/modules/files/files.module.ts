import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { File } from './entities/file.entity';
import { CoreItem } from '../core-items/entities/core-item.entity';
import { FilesService } from './files.service';
import { FilesController } from './files.controller';
import { FileService } from '../../common/utils/file-service.util';

@Module({
  imports: [TypeOrmModule.forFeature([File, CoreItem])],
  controllers: [FilesController],
  providers: [FilesService, FileService],
})
export class FilesModule {}
