/* eslint-disable prettier/prettier */
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Equipo } from './equipo.entity';
import { Pronostico } from './pronostico.entity';

@Entity('partidos')
export class Partido {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Equipo, (equipo) => equipo.partidosLocal)
  equipoLocal: Equipo;

  @Column()
  equipoLocalId: number;

  @ManyToOne(() => Equipo, (equipo) => equipo.partidosVisitante)
  equipoVisitante: Equipo;

  @Column()
  equipoVisitanteId: number;

  @Column({ type: 'timestamptz' })
  fechaHora: Date;

  @Column({ type: 'varchar', length: 10 })
  pais: string;

  @Column({ type: 'int', default: 1 })
  activo: number;

  @OneToMany(() => Pronostico, (pronostico) => pronostico.partido)
  pronosticos: Pronostico[];
}
