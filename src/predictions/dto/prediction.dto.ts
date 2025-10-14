// predictions/dto/prediction.dto.ts
import { IsString, IsNumber, IsDateString } from 'class-validator';

export class CreatePredictionDto {
  @IsString()
  matchName: string;

  @IsNumber()
  homeScore: number;

  @IsNumber()
  awayScore: number;

  @IsString()
  playerName: string;

  @IsDateString()
  deadline: string;
}

export class UpdatePredictionDto {
  @IsNumber()
  homeScore?: number;

  @IsNumber()
  awayScore?: number;

  @IsString()
  playerName?: string;
}