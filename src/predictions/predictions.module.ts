// predictions/predictions.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PredictionsController } from './predictions.controller';
import { PredictionsService } from './predictions.service';
import { Pronostico } from '../entities/pronostico.entity';
import { Partido } from 'src/entities';

@Module({
  imports: [TypeOrmModule.forFeature([Pronostico, Partido])],
  controllers: [PredictionsController],
  providers: [PredictionsService],
  exports: [PredictionsService],
})
export class PredictionsModule {}
