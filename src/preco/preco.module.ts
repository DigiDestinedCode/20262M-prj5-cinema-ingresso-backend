import { Module } from '@nestjs/common';
import { PrecoController } from './preco.controller';
import { PrecoService } from './preco.service';

@Module({
  controllers: [PrecoController],
  providers: [PrecoService],
})
export class PrecoModule {}