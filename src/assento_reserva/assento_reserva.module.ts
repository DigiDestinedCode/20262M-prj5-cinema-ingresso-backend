import { Module } from '@nestjs/common';
import { AssentoReservaController } from './assento_reserva.controller';
import { AssentoReservaService } from './assento_reserva.service';

@Module({
  controllers: [AssentoReservaController],
  providers: [AssentoReservaService],
})
export class AssentoReservaModule {}