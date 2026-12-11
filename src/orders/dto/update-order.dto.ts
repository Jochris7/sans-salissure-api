import { IsIn, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import type { OrderStatus } from '../../entities/Order';

export class UpdateOrderDto {
  @IsOptional()
  @IsIn(['nouvelle', 'acceptee', 'en_cours', 'terminee', 'payee'])
  status?: OrderStatus;

  @IsOptional()
  @IsString()
  assignedToId?: string | null;

  @IsOptional()
  @IsInt()
  @Min(0)
  fraisCustom?: number;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}
