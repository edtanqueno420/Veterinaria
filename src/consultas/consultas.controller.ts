import { Controller, Get, Post, Put, Delete, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { ConsultasService } from './consultas.service';
import { CreateConsultaDto } from './dto/create-consultas.dto';

@Controller('consultas')
export class ConsultasController {
  constructor(private readonly consultasService: ConsultasService) {}

  @Post()
  create(@Body() createConsultaDto: CreateConsultaDto) {
    return this.consultasService.create(createConsultaDto);
  }

  @Get()
  findAll() {
    return this.consultasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const consulta = this.consultasService.findOne(id);
    if (!consulta) {
      throw new HttpException('Consulta no encontrada', HttpStatus.NOT_FOUND);
    }
    return consulta;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<CreateConsultaDto>) {
    const actualizada = this.consultasService.update(id, updateData);
    if (!actualizada) {
      throw new HttpException('Consulta no encontrada', HttpStatus.NOT_FOUND);
    }
    return actualizada;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    const eliminada = this.consultasService.remove(id);
    if (!eliminada) {
      throw new HttpException('Consulta no encontrada', HttpStatus.NOT_FOUND);
    }
    return { mensaje: 'Consulta eliminada', data: eliminada };
  }

  // Cálculo de promedio 
  @Post('calculo-promedio-costo')
  calcularPromedio(@Body() body: { costos: number[]; limite?: number }) {
    if (!Array.isArray(body.costos)) {
      throw new HttpException('Debe enviar un arreglo de costos', HttpStatus.BAD_REQUEST);
    }
    return this.consultasService.calcularPromedioCosto(body.costos, body.limite);
  }

  // consultas por especie 
  @Post('contar-por-especie')
  contarPorEspecie(
    @Body() body: { consultas: Array<{ nombreMascota: string; especie: string }>; especieFiltro?: string },
  ) {
    if (!Array.isArray(body.consultas)) {
      throw new HttpException('Debe enviar un arreglo de consultas', HttpStatus.BAD_REQUEST);
    }
    return this.consultasService.contarPorEspecie(body.consultas, body.especieFiltro);
  }
}