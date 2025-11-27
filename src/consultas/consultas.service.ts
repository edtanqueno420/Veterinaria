// src/consultas/consultas.service.ts
import { Injectable } from '@nestjs/common';
import { CreateConsultaDto } from './dto/create-consultas.dto';
import { ConsultaVeterinaria } from './consultas.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ConsultasService {
  private consultas: ConsultaVeterinaria[] = [];

  // CRUD Básico
  create(createConsultaDto: CreateConsultaDto) {
    const nuevaConsulta: ConsultaVeterinaria = {
      id: uuidv4(),
      ...createConsultaDto,
    };
    this.consultas.push(nuevaConsulta);
    return nuevaConsulta;
  }

  findAll() {
    return this.consultas;
  }

  findOne(id: string) {
    return this.consultas.find(c => c.id === id) || null;
  }

  update(id: string, updateData: Partial<CreateConsultaDto>) {
    const consulta = this.consultas.find(c => c.id === id);
    if (!consulta) return null;
    Object.assign(consulta, updateData);
    return consulta;
  }

  remove(id: string) {
    const index = this.consultas.findIndex(c => c.id === id);
    if (index === -1) return null;
    const eliminada = this.consultas.splice(index, 1);
    return eliminada[0];
  }

  // Endpoint POST /consultas/calculo-promedio-costo
  calcularPromedioCosto(arregloCostos: number[], limite?: number) {
    // Recorrer el arreglo
    let costosFiltrados = arregloCostos;

    // Si hay límite, filtrar solo los menores o iguales
    if (limite !== undefined) {
      costosFiltrados = arregloCostos.filter(costo => costo <= limite);
    }

    // Si no hay costos válidos
    if (costosFiltrados.length === 0) {
      return {
        lista_costos_considerados: [],
        suma_total: 0,
        promedio_resultante: 0,
      };
    }

    // 3. Calcular promedio
    const suma = costosFiltrados.reduce((acc, val) => acc + val, 0);
    const promedio = suma / costosFiltrados.length;

    // 4. Devolver objeto
    return {
      lista_costos_considerados: costosFiltrados,
      suma_total: suma,
      promedio_resultante: Number(promedio.toFixed(2)),
    };
  }

  // 4. Endpoint POST /consultas/contar-por-especie
  contarPorEspecie(consultas: Array<{ nombreMascota: string; especie: string }>, especieFiltro?: string) {
    // Si no se envía filtro, contar todas las especies
    if (!especieFiltro) {
      const conteo: Record<string, number> = {};
      consultas.forEach(c => {
        conteo[c.especie] = (conteo[c.especie] || 0) + 1;
      });
      return Object.keys(conteo).map(especie => ({
        especie,
        total: conteo[especie],
      }));
    }

    // Si hay filtro, contar solo esa especie
    const total = consultas.filter(c => c.especie.toLowerCase() === especieFiltro.toLowerCase()).length;

    return {
      especie: especieFiltro,
      total,
    };
  }
}