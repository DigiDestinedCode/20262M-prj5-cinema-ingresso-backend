import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePrecoDto } from './dto/create-preco.dto';
import { UpdatePrecoDto } from './dto/update-preco.dto';

@Injectable()
export class PrecoService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreatePrecoDto) {
    return this.prisma.preco.create({
      data: {
        ...dto,
        preco_data_inicio: dto.preco_data_inicio
          ? new Date(dto.preco_data_inicio)
          : undefined,
        preco_data_fim: dto.preco_data_fim
          ? new Date(dto.preco_data_fim)
          : undefined,
      },
    });
  }

  findAll() {
    return this.prisma.preco.findMany();
  }

  async findOne(id: number) {
    const preco = await this.prisma.preco.findUnique({
      where: { preco_id: id },
    });
    if (!preco) throw new NotFoundException(`Preço #${id} não encontrado`);
    return preco;
  }

  async update(id: number, dto: UpdatePrecoDto) {
    await this.findOne(id);
    return this.prisma.preco.update({
      where: { preco_id: id },
      data: {
        ...dto,
        preco_data_inicio: dto.preco_data_inicio
          ? new Date(dto.preco_data_inicio)
          : undefined,
        preco_data_fim: dto.preco_data_fim
          ? new Date(dto.preco_data_fim)
          : undefined,
        preco_updated_at: new Date(),
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.preco.delete({
      where: { preco_id: id },
    });
  }
}