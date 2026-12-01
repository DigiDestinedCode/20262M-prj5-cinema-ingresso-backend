import { PartialType } from '@nestjs/mapped-types';
import { CreateAssentoReservaDto } from './create-assento-reserva.dto';

export class UpdateAssentoReservaDto extends PartialType(
  CreateAssentoReservaDto,
) {}