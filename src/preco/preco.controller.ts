import { Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post } from '@nestjs/common';
import { CreatePrecoDto } from './dto/create-preco.dto';
import { UpdatePrecoDto } from './dto/update-preco.dto';
import { PrecoService } from './preco.service';

@Controller('precos')
export class PrecoController {
  constructor(private readonly precoService: PrecoService) {}

  @Post()
  create(@Body() dto: CreatePrecoDto) {
    return this.precoService.create(dto);
  }

  @Get()
  findAll() {
    return this.precoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.precoService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePrecoDto) {
    return this.precoService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.precoService.remove(id);
  }
}