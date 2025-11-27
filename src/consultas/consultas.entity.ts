// src/consultas/entities/consulta.entity.ts
export class ConsultaVeterinaria {
  id: string;
  nombreMascota: string;
  especie: string; // perro, gato, etc.
  edad: number;
  nombreDueno: string;
  telefonoContacto: string;
  fechaConsulta: string; // formato ISO: "2025-04-15"
  motivoConsulta: string;
  costoConsulta: number;
  estado: 'programada' | 'atendida' | 'cancelada';
}