/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pronostico } from '../entities/pronostico.entity';
import { Partido } from '../entities/partido.entity';
import { CreatePredictionDto, UpdatePredictionDto } from './dto/prediction.dto';
import { PronosticoItemDto } from './dto/save-predictions.dto';

@Injectable()
export class PredictionsService {
  constructor(
    @InjectRepository(Pronostico)
    private pronosticoRepository: Repository<Pronostico>,
    @InjectRepository(Partido)
    private partidoRepository: Repository<Partido>,
  ) {}

  async guardarPronosticos(
    usuarioId: number,
    pronosticos: PronosticoItemDto[],
  ) {
    const resultados: {
      creados: number;
      actualizados: number;
      errores: Array<{ partidoId: number; error: string }>;
    } = {
      creados: 0,
      actualizados: 0,
      errores: [],
    };

    for (const pronosticoData of pronosticos) {
      try {
        // 1. Verificar que el partido existe
        const partido = await this.partidoRepository.findOne({
          where: { id: pronosticoData.partidoId },
        });

        if (!partido) {
          resultados.errores.push({
            partidoId: pronosticoData.partidoId,
            error: 'Partido no encontrado',
          });
          continue;
        }

        // 2. Verificar que no haya pasado el deadline (4 horas antes del partido)
        const fechaPartido = new Date(partido.fechaHora);
        const deadline = new Date(fechaPartido.getTime() - 4 * 60 * 60 * 1000);
        const ahora = new Date();

        if (ahora > deadline) {
          resultados.errores.push({
            partidoId: pronosticoData.partidoId,
            error: 'El tiempo para pronosticar este partido ha expirado',
          });
          continue;
        }

        // 3. Buscar si ya existe un pronóstico para este usuario y partido
        const pronosticoExistente = await this.pronosticoRepository.findOne({
          where: {
            partidoId: pronosticoData.partidoId,
            usuarioId: usuarioId,
          },
        });

        if (pronosticoExistente) {
          // Actualizar pronóstico existente
          pronosticoExistente.golesLocal = pronosticoData.golesLocal;
          pronosticoExistente.golesVisita = pronosticoData.golesVisita;
          pronosticoExistente.jugadorId = pronosticoData.jugadorId || null;
          pronosticoExistente.updatedAt = new Date();

          await this.pronosticoRepository.save(pronosticoExistente);
          resultados.actualizados++;
        } else {
          // Crear nuevo pronóstico
          const nuevoPronostico = this.pronosticoRepository.create({
            partidoId: pronosticoData.partidoId,
            usuarioId: usuarioId,
            golesLocal: pronosticoData.golesLocal,
            golesVisita: pronosticoData.golesVisita,
            jugadorId: pronosticoData.jugadorId || null,
          });

          await this.pronosticoRepository.save(nuevoPronostico);
          resultados.creados++;
        }
      } catch (error) {
        resultados.errores.push({
          partidoId: pronosticoData.partidoId,
          error: error.message || 'Error al guardar pronóstico',
        });
      }
    }

    return {
      success: true,
      message: `Pronósticos guardados: ${resultados.creados} creados, ${resultados.actualizados} actualizados`,
      resultados,
    };
  }
}
