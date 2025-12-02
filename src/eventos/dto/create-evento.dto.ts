import {
  IsString,
  IsOptional,
  IsDateString,
  Matches,
  Length,
} from 'class-validator';

export class CreateEventoDto {
  @IsString()
  @Length(3, 120)
  titulo: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsDateString()
  fecha: string;

  @Matches(/^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/, {
    message: 'Hora debe estar en formato HH:mm o HH:mm:ss',
  })
  hora: string;
}