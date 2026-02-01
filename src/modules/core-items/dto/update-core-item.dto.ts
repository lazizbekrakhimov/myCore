import { PartialType } from '@nestjs/mapped-types';
import { CreateCoreItemDto } from './create-core-item.dto';

export class UpdateCoreItemDto extends PartialType(CreateCoreItemDto) {}
