import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';

@Injectable()
export class TicketService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTicketDto) {
    await this.ensureRelations(dto.preco_id, dto.assento_reserva_id);
    await this.ensureUniqueCode(dto.ticket_codigo);

    return this.prisma.ticket.create({
      data: {
        ...dto,
        ticket_data_cancelamento: dto.ticket_data_cancelamento
          ? new Date(dto.ticket_data_cancelamento)
          : undefined,
      },
      include: { preco: true, assento_reserva: true },
    });
  }

  findAll() {
    return this.prisma.ticket.findMany({
      orderBy: { ticket_id: 'asc' },
      include: { preco: true, assento_reserva: true },
    });
  }

  async findOne(id: number) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { ticket_id: id },
      include: { preco: true, assento_reserva: true },
    });

    if (!ticket) {
      throw new NotFoundException(`Ticket ${id} não encontrado`);
    }

    return ticket;
  }

  async update(id: number, dto: UpdateTicketDto) {
    const current = await this.findOne(id);

    if (dto.preco_id !== undefined || dto.assento_reserva_id !== undefined) {
      await this.ensureRelations(
        dto.preco_id ?? current.preco_id,
        dto.assento_reserva_id ?? current.assento_reserva_id,
      );
    }

    if (dto.ticket_codigo && dto.ticket_codigo !== current.ticket_codigo) {
      await this.ensureUniqueCode(dto.ticket_codigo);
    }

    return this.prisma.ticket.update({
      where: { ticket_id: id },
      data: {
        ...dto,
        ticket_data_cancelamento: dto.ticket_data_cancelamento
          ? new Date(dto.ticket_data_cancelamento)
          : undefined,
        ticket_updated_at: new Date(),
      },
      include: { preco: true, assento_reserva: true },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.ticket.delete({
      where: { ticket_id: id },
    });
  }

  private async ensureRelations(precoId: number, assentoReservaId: number) {
    const preco = await this.prisma.preco.findUnique({
      where: { preco_id: precoId },
      select: { preco_id: true },
    });

    if (!preco) {
      throw new NotFoundException(`Preço ${precoId} não encontrado`);
    }

    const assentoReserva = await this.prisma.assento_reserva.findUnique({
      where: { assento_reserva_id: assentoReservaId },
      select: { assento_reserva_id: true },
    });

    if (!assentoReserva) {
      throw new NotFoundException(
        `AssentoReserva ${assentoReservaId} não encontrado`,
      );
    }
  }

  private async ensureUniqueCode(ticketCodigo: string) {
    const existing = await this.prisma.ticket.findUnique({
      where: { ticket_codigo: ticketCodigo },
      select: { ticket_id: true },
    });

    if (existing) {
      throw new ConflictException(
        `Já existe um ticket com o código ${ticketCodigo}`,
      );
    }
  }
}