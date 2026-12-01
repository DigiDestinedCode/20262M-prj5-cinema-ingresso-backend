import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateTicketDto {
  @IsInt()
  @IsPositive()
  preco_id!: number;

  @IsInt()
  @IsPositive()
  assento_reserva_id!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  ticket_codigo!: string;

  @IsInt()
  ticket_status!: number;

  @IsOptional()
  @IsDateString()
  ticket_data_cancelamento?: string;
}