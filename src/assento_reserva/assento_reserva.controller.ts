import { Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post } from '@nestjs/common';
import { AssentoReservaService } from './assento_reserva.service';
import { CreateAssentoReservaDto } from './dto/create-assento-reserva.dto';
import { UpdateAssentoReservaDto } from './dto/update-assento-reserva.dto';

@Controller('assentos-reservas')
export class AssentoReservaController {
  constructor(
    private readonly assentoReservaService: AssentoReservaService,
  ) {}

  @Post()
  create(@Body() dto: CreateAssentoReservaDto) {
    return this.assentoReservaService.create(dto);
  }

  @Get()
  findAll() {
    return this.assentoReservaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.assentoReservaService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAssentoReservaDto,
  ) {
    return this.assentoReservaService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.assentoReservaService.remove(id);
  }
}