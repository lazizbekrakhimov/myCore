import { IsNotEmpty, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateReminderDto {
  @IsUUID()
  @IsNotEmpty()
  coreItemId: string;

  @IsNotEmpty()
  @Type(() => Date)
  remindAt: Date;
}
