import { Test, TestingModule } from '@nestjs/testing';
import { EventosService } from './eventos.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Evento } from './entities/evento';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('EventosService', () => {
  let service: EventosService;
  let repo: jest.Mocked<Repository<Evento>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EventosService,
        {
          provide: getRepositoryToken(Evento),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            find: jest.fn(),
            findOneBy: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<EventosService>(EventosService);
    repo = module.get(getRepositoryToken(Evento));
  });

  it('debería crear un evento válido', async () => {
    const dto: CreateEventoDto = {
      titulo: 'Entrega práctica INF780',
      descripcion: 'Subir a Moodle antes del lunes',
      fecha: '2099-10-30',
      hora: '10:00',
    };

    const evento = { id: 1, ...dto, createdAt: new Date(), updatedAt: new Date() };

    repo.create.mockReturnValue(dto as Evento);
    repo.save.mockResolvedValue(evento);

    const result = await service.create(dto);

    expect(result).toEqual(evento);
    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalledWith(dto);
  });

  it('debería lanzar error si la fecha es pasada', async () => {
    const dto: CreateEventoDto = {
      titulo: 'Evento pasado',
      descripcion: 'Ya ocurrió',
      fecha: '2000-01-01',
      hora: '10:00',
    };

    await expect(service.create(dto)).rejects.toThrow(BadRequestException);
  });

  it('debería listar todos los eventos', async () => {
    const eventos = [
      {
        id: 1,
        titulo: 'Evento',
        descripcion: 'Descripción',
        fecha: '2099-10-30',
        hora: '10:00',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    repo.find.mockResolvedValue(eventos);

    const result = await service.findAll();

    expect(result).toEqual(eventos);
    expect(repo.find).toHaveBeenCalled();
  });

  it('debería obtener un evento por ID', async () => {
    const evento = {
      id: 1,
      titulo: 'Evento',
      descripcion: 'Descripción',
      fecha: '2099-10-30',
      hora: '10:00',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repo.findOneBy.mockResolvedValue(evento);

    const result = await service.findOne(1);

    expect(result).toEqual(evento);
    expect(repo.findOneBy).toHaveBeenCalledWith({ id: 1 });
  });

  it('debería lanzar error si el evento no existe', async () => {
    repo.findOneBy.mockResolvedValue(null);

    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('debería actualizar un evento válido', async () => {
    const dto: UpdateEventoDto = {
      titulo: 'Actualizado',
    };

    const original = {
      id: 1,
      titulo: 'Original',
      descripcion: 'Descripción',
      fecha: '2099-10-30',
      hora: '10:00',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updated = { ...original, ...dto };

    repo.findOneBy.mockResolvedValue(original);
    repo.save.mockResolvedValue(updated);

    const result = await service.update(1, dto);

    expect(result).toEqual(updated);
    expect(repo.save).toHaveBeenCalledWith(updated);
  });

  it('debería lanzar error si se actualiza con fecha pasada', async () => {
    const dto: UpdateEventoDto = {
      fecha: '2000-01-01',
      hora: '10:00',
    };

    const evento = {
      id: 1,
      titulo: 'Evento',
      descripcion: 'Descripción',
      fecha: '2099-10-30',
      hora: '10:00',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repo.findOneBy.mockResolvedValue(evento);

    await expect(service.update(1, dto)).rejects.toThrow(BadRequestException);
  });

  it('debería eliminar un evento existente', async () => {
    const evento = {
      id: 1,
      titulo: 'Evento',
      descripcion: 'Descripción',
      fecha: '2099-10-30',
      hora: '10:00',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repo.findOneBy.mockResolvedValue(evento);
    repo.remove.mockResolvedValue(evento);

    await service.remove(1);

    expect(repo.findOneBy).toHaveBeenCalledWith({ id: 1 });
    expect(repo.remove).toHaveBeenCalledWith(evento);
  });
});