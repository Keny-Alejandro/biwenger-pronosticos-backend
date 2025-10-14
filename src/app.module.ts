import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { PredictionsModule } from './predictions/predictions.module';
import { User } from './entities/user.entity';
import { Equipo } from './entities/equipo.entity';
import { Jugador } from './entities/jugador.entity';
import { Partido } from './entities/partido.entity';
import { Pronostico } from './entities/pronostico.entity';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { PartidosModule } from './partidos/partidos.module';

// Cargar .env manualmente para Windows
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.POSTGRES_URL,
      entities: [User, Equipo, Jugador, Partido, Pronostico],
      synchronize: process.env.NODE_ENV !== 'production',
      ssl: { rejectUnauthorized: false },
      autoLoadEntities: true,
      logging: false,
    }),
    AuthModule,
    PredictionsModule,
    PartidosModule
  ],
})
export class AppModule {}