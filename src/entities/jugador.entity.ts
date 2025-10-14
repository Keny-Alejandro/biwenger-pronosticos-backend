import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';
import { Equipo } from './equipo.entity';
import { Pronostico } from './pronostico.entity';

@Entity('jugadores')
export class Jugador {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  foto: string; // URL de la foto

  @ManyToOne(() => Equipo, equipo => equipo.jugadores)
  equipo: Equipo;

  @Column()
  equipoId: number;

  @OneToMany(() => Pronostico, pronostico => pronostico.jugador)
  pronosticos: Pronostico[];
}