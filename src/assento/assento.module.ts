import { Module } from '@nestjs/common';
import { AssentoController } from './assento.controller';
import { AssentoService } from './assento.service';

@Module({
  controllers: [AssentoController],
  providers: [AssentoService],
})
export class AssentoModule {}