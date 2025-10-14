/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable prettier/prettier */
// partidos/partidos.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Partido } from '../entities/partido.entity';
import { Pronostico } from '../entities/pronostico.entity';
import { DataSource } from 'typeorm';

@Injectable()
export class PartidosService {
  constructor(
    @InjectRepository(Partido)
    private partidoRepository: Repository<Partido>,
    @InjectRepository(Pronostico)
    private pronosticoRepository: Repository<Pronostico>,
    private dataSource: DataSource,
  ) {}

  async findAllWithEquipos() {
    return this.partidoRepository
      .createQueryBuilder('p')
      .select([
        'p.id as id',
        'p.fechaHora as "fechaHora"',
        'el.nombre as "equipoLocal"',
        'el.escudo as "escudoLocal"',
        'ev.nombre as "equipoVisitante"',
        'ev.escudo as "escudoVisitante"',
        'el.pais as "bandera"',
      ])
      .innerJoin('p.equipoLocal', 'el')
      .innerJoin('p.equipoVisitante', 'ev')
      .where('p.activo = 1')
      .getRawMany();
  }

  async findPronosticosByUser(userId: number) {
    return this.pronosticoRepository
      .createQueryBuilder('p')
      .select([
        'p.usuarioId as "userID"',
        'ps.id as "partidoid"',
        'p.createdAt as "fechapronostico"',
        'p.updatedAt as "actualizacionpronostico"',
        'p.golesLocal as "goleslocal"',
        'p.golesVisita as "golesvisita"',
        'p.jugadorId as "goleadorid"', // ⬅️ AGREGADO
        'e.escudo as "escudogoleador"',
        'j.nombre as "nombregoleador"',
        'j.foto as "fotogoleador"',
      ])
      .leftJoin('p.jugador', 'j') // ⬅️ CAMBIO: leftJoin en lugar de innerJoin
      .leftJoin('j.equipo', 'e') // ⬅️ CAMBIO: leftJoin en lugar de innerJoin
      .innerJoin('p.partido', 'ps')
      .innerJoin('p.usuario', 'u')
      .where('p.usuarioId = :userId', { userId })
      .getRawMany();
  }

  async getJugadoresByPartido(partidoId: number) {
    const jugadores = await this.dataSource.query(
      `
      SELECT 
        j.id,
        j.nombre,
        j.foto,
        j."equipoId",
        e.nombre as nombre_equipo,
        e.escudo as escudo_equipo
      FROM partidos p
      INNER JOIN equipos el ON el.id = p."equipoLocalId"
      INNER JOIN equipos ev ON ev.id = p."equipoVisitanteId"
      INNER JOIN jugadores j ON (j."equipoId" = p."equipoLocalId" OR j."equipoId" = p."equipoVisitanteId")
      INNER JOIN equipos e ON e.id = j."equipoId"
      WHERE p.id = $1
      ORDER BY j.nombre
    `,
      [partidoId],
    );

    return jugadores;
  }

  async findAllPronosticosConDetalles() {
    return this.pronosticoRepository
      .createQueryBuilder('p')
      .select([
        'p.id as id',
        'u.id as "usuarioId"',
        'u.username as "username"',
        'p2.id as "partidoId"',
        'el.nombre as "equipoLocal"',
        'el.escudo as "escudoLocal"',
        'ev.nombre as "equipoVisitante"',
        'ev.escudo as "escudoVisitante"',
        'p.golesLocal as "golesLocal"',
        'p.golesVisita as "golesVisita"',
        'j.nombre as "nombreGoleador"',
        'j.foto as "fotoGoleador"',
        'p.acertadoGoleador as "acertadoGoleador"',
        'p.acertadoResultado as "acertadoResultado"',
        'p2.fechaHora as "fechaHora"',
      ])
      .innerJoin('p.usuario', 'u')
      .innerJoin('p.partido', 'p2')
      .innerJoin('p.jugador', 'j')
      .innerJoin('p2.equipoLocal', 'el')
      .innerJoin('p2.equipoVisitante', 'ev')
      .orderBy('u.username', 'ASC')
      .addOrderBy('p2.fechaHora', 'DESC')
      .getRawMany();
  }

  async findPronosticosPartidosActivos() {
    return this.pronosticoRepository
      .createQueryBuilder('p')
      .select([
        'p.id as "pronosticoId"',
        'p2.id as "partidoId"',
        'u.username as username',
        'el.nombre as "equipoLocal"',
        'el.escudo as "escudoLocal"',
        'ev.nombre as "equipoVisitante"',
        'ev.escudo as "escudoVisitante"',
        'p.golesLocal as "golesLocal"',
        'p.golesVisita as "golesVisita"',
        'p.jugadorId as "goleadorId"', 
        'j.nombre as "nombreGoleador"',
        'j.foto as "fotoGoleador"',
        'p2.fechaHora as "fechaHora"',
      ])
      .innerJoin('p.usuario', 'u')
      .innerJoin('p.partido', 'p2')
      .leftJoin('p.jugador', 'j')
      .innerJoin('p2.equipoLocal', 'el')
      .innerJoin('p2.equipoVisitante', 'ev')
      .where('p2.activo = :activo', { activo: 1 })
      .orderBy('p2.fechaHora', 'ASC')
      .addOrderBy('u.username', 'ASC')
      .getRawMany();
  }
}
