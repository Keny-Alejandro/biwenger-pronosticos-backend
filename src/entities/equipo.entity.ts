import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Partido } from './partido.entity';
import { Jugador } from './jugador.entity';

@Entity('equipos')
export class Equipo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  escudo: string; // URL del escudo

  @Column()
  pais: string;

  @OneToMany(() => Partido, partido => partido.equipoLocal)
  partidosLocal: Partido[];

  @OneToMany(() => Partido, partido => partido.equipoVisitante)
  partidosVisitante: Partido[];

  @OneToMany(() => Jugador, jugador => jugador.equipo)
  jugadores: Jugador[];
}