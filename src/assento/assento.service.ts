import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAssentoDto } from './dto/create-assento.dto';
import { UpdateAssentoDto } from './dto/update-assento.dto';

@Injectable()
export class AssentoService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateAssentoDto) {
    return this.prisma.assento.create({ data: dto });
  }

  findAll(sala_id?: number) {
    return this.prisma.assento.findMany({
      where: sala_id ? { sala_id } : undefined,
    });
  }

  async findOne(id: number) {
    const assento = await this.prisma.assento.findUnique({
      where: { assento_id: id },
    });
    if (!assento) throw new NotFoundException(`Assento #${id} não encontrado`);
    return assento;
  }

  async update(id: number, dto: UpdateAssentoDto) {
    await this.findOne(id);
    return this.prisma.assento.update({
      where: { assento_id: id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.assento.delete({
      where: { assento_id: id },
    });
  }
}