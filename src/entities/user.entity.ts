// src/entities/user.entity.ts

import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Pronostico } from './pronostico.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  @Column()
  keypass: string

  @OneToMany(() => Pronostico, pronostico => pronostico.usuario)
  pronosticos: Pronostico[];
}