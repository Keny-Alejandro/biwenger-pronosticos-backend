// src/pronosticos/dto/save-predictions.dto.ts
import { IsArray, ValidateNested, IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class PronosticoItemDto {
  @IsNumber()
  partidoId: number;

  @IsNumber()
  golesLocal: number;

  @IsNumber()
  golesVisita: number;

  @IsOptional()
  @IsNumber()
  jugadorId?: number | null;
}

export class SavePronosticosDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PronosticoItemDto)
  pronosticos: PronosticoItemDto[];
}
