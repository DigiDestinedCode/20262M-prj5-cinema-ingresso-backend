import { Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post,Query } from '@nestjs/common';
import { AssentoService } from './assento.service';
import { CreateAssentoDto } from './dto/create-assento.dto';
import { UpdateAssentoDto } from './dto/update-assento.dto';

@Controller('assentos')
export class AssentoController {
  constructor(private readonly assentoService: AssentoService) {}

  @Post()
  create(@Body() dto: CreateAssentoDto) {
    return this.assentoService.create(dto);
  }

  @Get()
  findAll(@Query('sala_id') salaId?: string) {
    return this.assentoService.findAll(salaId ? Number(salaId) : undefined);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.assentoService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAssentoDto,
  ) {
    return this.assentoService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.assentoService.remove(id);
  }
}