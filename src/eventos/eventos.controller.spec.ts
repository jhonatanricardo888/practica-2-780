import { Test, TestingModule } from '@nestjs/testing';
import { EventosController } from './eventos.controller';
import { EventosService } from './eventos.service';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { Evento } from './entities/evento';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('EventosController', () => {
  let controller: EventosController;
  let service: EventosService;

  beforeEach(async () => {
    const mockService = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [EventosController],
      providers: [
        {
          provide: EventosService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<EventosController>(EventosController);
    service = module.get<EventosService>(EventosService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('Debería crear un nuevo evento', async () => {
      const dto: CreateEventoDto = {
        titulo: 'Entrega práctica INF780',
        descripcion: 'Subir a Moodle antes del lunes',
        fecha: '2025-10-30',
        hora: '10:00',
      };

      const mockEvento: Evento = {
        id: 1,
        ...dto,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest.spyOn(service, 'create').mockResolvedValue(mockEvento);

      const result = await controller.create(dto);
      expect(result).toEqual(mockEvento);
      expect(service.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('findAll', () => {
    it('Debería retornar todos los eventos', async () => {
      const mockEventos: Evento[] = [
        {
          id: 1,
          titulo: 'Evento 1',
          descripcion: 'Descripción',
          fecha: '2025-10-30',
          hora: '10:00',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      jest.spyOn(service, 'findAll').mockResolvedValue(mockEventos);

      const result = await controller.findAll();
      expect(result).toEqual(mockEventos);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('Debería retornar un evento por ID', async () => {
      const mockEvento: Evento = {
        id: 1,
        titulo: 'Evento 1',
        descripcion: 'Descripción',
        fecha: '2025-10-30',
        hora: '10:00',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest.spyOn(service, 'findOne').mockResolvedValue(mockEvento);

      const result = await controller.findOne(1);
      expect(result).toEqual(mockEvento);
      expect(service.findOne).toHaveBeenCalledWith(1);
    });

    it('Debería lanzar NotFoundException si el evento no existe', async () => {
      jest.spyOn(service, 'findOne').mockRejectedValue(new NotFoundException());

      await expect(controller.findOne(999)).rejects.toThrow(NotFoundException);
      expect(service.findOne).toHaveBeenCalledWith(999);
    });
  });

  describe('update', () => {
    it('Debería actualizar un evento existente', async () => {
      const dto: UpdateEventoDto = {
        titulo: 'Actualizado',
      };

      const mockEvento: Evento = {
        id: 1,
        titulo: 'Actualizado',
        descripcion: 'Descripción',
        fecha: '2025-10-30',
        hora: '10:00',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest.spyOn(service, 'update').mockResolvedValue(mockEvento);

      const result = await controller.update(1, dto);
      expect(result).toEqual(mockEvento);
      expect(service.update).toHaveBeenCalledWith(1, dto);
    });
  });

  describe('remove', () => {
    it('Debería eliminar un evento existente', async () => {
      jest.spyOn(service, 'remove').mockResolvedValue();

      await controller.remove(1);
      expect(service.remove).toHaveBeenCalledWith(1);
    });
  });
});