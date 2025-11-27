// src/consultas/dto/create-consulta.dto.ts
import { IsString, IsNumber, IsIn, IsDateString } from 'class-validator';

export class CreateConsultaDto {
  @IsString()
  nombreMascota: string;

  @IsString()
  especie: string;

  @IsNumber()
  edad: number;

  @IsString()
  nombreDueno: string;

  @IsString()
  telefonoContacto: string;

  @IsDateString()
  fechaConsulta: string;

  @IsString()
  motivoConsulta: string;

  @IsNumber()
  costoConsulta: number;

  @IsIn(['programada', 'atendida', 'cancelada'])
  estado: 'programada' | 'atendida' | 'cancelada';
}