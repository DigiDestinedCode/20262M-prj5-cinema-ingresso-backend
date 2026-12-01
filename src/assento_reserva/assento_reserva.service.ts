import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAssentoReservaDto } from './dto/create-assento-reserva.dto';
import { UpdateAssentoReservaDto } from './dto/update-assento-reserva.dto';

@Injectable()
export class AssentoReservaService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateAssentoReservaDto) {
    await this.ensureRelations(dto.reserva_id, dto.assento_id);

    return this.prisma.assento_reserva.create({
      data: dto,
      include: { assento: true, reserva: true },
    });
  }

  findAll() {
    return this.prisma.assento_reserva.findMany({
      orderBy: { assento_reserva_id: 'asc' },
      include: { assento: true, reserva: true },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.assento_reserva.findUnique({
      where: { assento_reserva_id: id },
      include: { assento: true, reserva: true },
    });

    if (!item) {
      throw new NotFoundException(`AssentoReserva ${id} não encontrado`);
    }

    return item;
  }

  async update(id: number, dto: UpdateAssentoReservaDto) {
    const current = await this.findOne(id);

    if (dto.reserva_id !== undefined || dto.assento_id !== undefined) {
      await this.ensureRelations(
        dto.reserva_id ?? current.reserva_id,
        dto.assento_id ?? current.assento_id,
      );
    }

    return this.prisma.assento_reserva.update({
      where: { assento_reserva_id: id },
      data: dto,
      include: { assento: true, reserva: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.assento_reserva.delete({
      where: { assento_reserva_id: id },
    });
  }

  private async ensureRelations(reservaId: number, assentoId: number) {
    const reserva = await this.prisma.reserva.findUnique({
      where: { reserva_id: reservaId },
      select: { reserva_id: true },
    });

    if (!reserva) {
      throw new NotFoundException(`Reserva ${reservaId} não encontrada`);
    }

    const assento = await this.prisma.assento.findUnique({
      where: { assento_id: assentoId },
      select: { assento_id: true },
    });

    if (!assento) {
      throw new NotFoundException(`Assento ${assentoId} não encontrado`);
    }
  }
}