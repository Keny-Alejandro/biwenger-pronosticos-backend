/* eslint-disable prettier/prettier */
// partidos/partidos.controller.ts
import { Controller, Get, UseGuards, Request, Param } from '@nestjs/common';
import { PartidosService } from './partidos.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('partidos')
export class PartidosController {
  constructor(private partidosService: PartidosService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.partidosService.findAllWithEquipos();
  }

  @Get('mis-pronosticos')
  @UseGuards(JwtAuthGuard)
  findMisPronosticos(@Request() req) {
    return this.partidosService.findPronosticosByUser(req.user.userId);
  }

  @Get(':id/jugadores')
  @UseGuards(JwtAuthGuard)
  async getJugadoresByPartido(@Param('id') partidoId: number) {
    return this.partidosService.getJugadoresByPartido(partidoId);
  }

  @Get('estadisticas')
  async getEstadisticas() {
    return this.partidosService.findAllPronosticosConDetalles();
  }

  @Get('pronosticos-activos')
  async getPronosticosActivos() {
    return this.partidosService.findPronosticosPartidosActivos();
  }
}
