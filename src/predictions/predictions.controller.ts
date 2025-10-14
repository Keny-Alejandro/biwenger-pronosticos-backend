/* eslint-disable prettier/prettier */
// predictions/predictions.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { PredictionsService } from './predictions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreatePredictionDto, UpdatePredictionDto } from './dto/prediction.dto';
import { SavePronosticosDto } from './dto/save-predictions.dto'; // ⬅️ CAMBIO AQUÍ

@Controller('predictions')
@UseGuards(JwtAuthGuard)
export class PredictionsController {
  constructor(private readonly predictionsService: PredictionsService) {}

  @Post('guardar')
  async guardarPronosticos(
    @Request() req,
    @Body() savePronosticosDto: SavePronosticosDto,
  ) {
    const usuarioId = req.user.userId;
    return await this.predictionsService.guardarPronosticos(
      usuarioId,
      savePronosticosDto.pronosticos,
    );
  }
}
