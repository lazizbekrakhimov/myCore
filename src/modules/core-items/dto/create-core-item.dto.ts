import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CoreItemStatus, CoreItemType } from 'src/common/enums/core-item.enum';

export class CreateCoreItemDto {
  @IsUUID()
  @IsNotEmpty()
  lifeAreaId: string;

  @IsEnum(CoreItemType)
  @IsNotEmpty()
  type: CoreItemType;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(CoreItemStatus)
  @IsOptional()
  status?: CoreItemStatus;

  @IsInt()
  @Min(1)
  @Max(5)
  @IsOptional()
  priority?: number;

  @IsOptional()
  @Type(() => Date)
  dueAt?: Date;
}
