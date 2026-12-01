import { IsInt, IsPositive } from 'class-validator';

export class CreateAssentoReservaDto {
  @IsInt()
  @IsPositive()
  reserva_id!: number;

  @IsInt()
  @IsPositive()
  assento_id!: number;
}