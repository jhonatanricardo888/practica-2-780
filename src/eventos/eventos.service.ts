import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Evento } from './entities/evento';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { esFechaHoraFutura } from './utils/validar-fecha-hora';

@Injectable()
export class EventosService {
  constructor(
    @InjectRepository(Evento)
    private repo: Repository<Evento>,
  ) {}

  private readonly logger = new Logger(EventosService.name);

  async create(dto: CreateEventoDto): Promise<Evento> {
    if (!esFechaHoraFutura(dto.fecha, dto.hora)) {
      throw new BadRequestException('La fecha y hora deben ser futuras');
    }
    const evento = this.repo.create(dto);
    const saved = await this.repo.save(evento);
    this.logger.log(`Evento creado: id=${saved.id} titulo="${saved.titulo}"`);
    return saved;
  }

  findAll(): Promise<Evento[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Evento> {
    const evento = await this.repo.findOneBy({ id });
    if (!evento) throw new NotFoundException('Evento no encontrado');
    return evento;
  }

  async update(id: number, dto: UpdateEventoDto): Promise<Evento> {
    const evento = await this.findOne(id);
    if (dto.fecha && dto.hora && !esFechaHoraFutura(dto.fecha, dto.hora)) {
      throw new BadRequestException('La fecha y hora deben ser futuras');
    }

    Object.assign(evento, dto);
    const updated = await this.repo.save(evento);
    this.logger.log(`Evento actualizado: id=${updated.id}`);
    return updated;
  }

  async remove(id: number): Promise<void> {
    const evento = await this.findOne(id);
    await this.repo.remove(evento);
    this.logger.log(`Evento eliminado: id=${id}`);
  }
}