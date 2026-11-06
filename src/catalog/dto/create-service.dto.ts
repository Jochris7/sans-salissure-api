import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
  MinLength,
} from 'class-validator';
import {
  SERVICE_ICON_NAMES,
  type ServiceIconName,
} from '../../entities/service-icons';

export class CreateServiceDto {
  @IsString()
  @MinLength(1)
  label!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(SERVICE_ICON_NAMES)
  icon?: ServiceIconName;

  // Prix par défaut : stocké comme une option "default" qui disparaît dès que
  // l'admin ajoute de vraies options.
  @IsOptional()
  @IsInt()
  @Min(0)
  defaultPrice?: number;
}
