import { IsNotEmpty, IsOptional, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateHabitLogDto {
  @IsUUID()
  @IsNotEmpty()
  coreItemId: string;

  @IsOptional()
  @Type(() => Date)
  loggedAt?: Date;
}
