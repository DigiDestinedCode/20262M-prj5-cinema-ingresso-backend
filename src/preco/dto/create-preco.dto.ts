import { Type } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreatePrecoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  preco_descricao!: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  preco_valor!: number;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  preco_valor_final!: number;

  @IsOptional()
  @IsDateString()
  preco_data_inicio?: string;

  @IsOptional()
  @IsDateString()
  preco_data_fim?: string;

  @IsOptional()
  @IsInt()
  preco_status?: number;
}