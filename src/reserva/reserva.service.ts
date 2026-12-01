import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaDto } from './dto/update-reserva.dto';

@Injectable()
export class ReservaService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateReservaDto) {
    return this.prisma.reserva.create({
      data: {
        ...dto,
        reserva_bloqueado_at: dto.reserva_bloqueado_at
          ? new Date(dto.reserva_bloqueado_at)
          : undefined,
      },
    });
  }

  findAll() {
    return this.prisma.reserva.findMany({
      include: { assento_reserva: true },
    });
  }

  async findOne(id: number) {
    const reserva = await this.prisma.reserva.findUnique({
      where: { reserva_id: id },
      include: { assento_reserva: true },
    });
    if (!reserva) throw new NotFoundException(`Reserva #${id} não encontrada`);
    return reserva;
  }

  async update(id: number, dto: UpdateReservaDto) {
    await this.findOne(id);
    return this.prisma.reserva.update({
      where: { reserva_id: id },
      data: {
        ...dto,
        reserva_bloqueado_at: dto.reserva_bloqueado_at
          ? new Date(dto.reserva_bloqueado_at)
          : undefined,
        reserva_updated_at: new Date(),
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.reserva.delete({
      where: { reserva_id: id },
    });
  }
}