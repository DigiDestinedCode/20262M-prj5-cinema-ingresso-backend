import { IsDateString, IsInt, IsOptional, IsPositive } from 'class-validator';

export class CreateReservaDto {
  @IsInt()
  @IsPositive()
  sessao_id!: number;

  @IsInt()
  reserva_status!: number;

  @IsOptional()
  @IsDateString()
  reserva_bloqueado_at?: string;
}