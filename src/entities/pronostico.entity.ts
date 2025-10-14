import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Partido } from './partido.entity';
import { Jugador } from './jugador.entity';

@Entity('pronosticos')
export class Pronostico {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Partido, (partido) => partido.pronosticos)
  partido: Partido;

  @Column()
  partidoId: number;

  @ManyToOne(() => User, (user) => user.pronosticos)
  usuario: User;

  @Column()
  usuarioId: number;

  @Column()
  golesLocal: number;

  @Column()
  golesVisita: number;

  @ManyToOne(() => Jugador, (jugador) => jugador.pronosticos, { nullable: true })
  jugador: Jugador;

  @Column({ nullable: true })
  jugadorId: number | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn({ nullable: true })
  updatedAt: Date;

  @Column({ type: 'int', default: 0 })
  acertadoResultado: number;

  @Column({ type: 'int', default: 0 })
  acertadoGoleador: number;
}