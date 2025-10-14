// auth/auth.controller.ts
import {
  Controller,
  Post,
  Body,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';

export class RecoverPasswordDto {
  username: string;
  keypass: string;
  newPassword: string;
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  register(
    @Body() body: { username: string; password: string; keypass: string },
  ) {
    return this.authService.register(
      body.username,
      body.password,
      body.keypass,
    );
  }

  @Post('login')
  login(@Body() body: { username: string; password: string }) {
    return this.authService.login(body.username, body.password);
  }

  @Post('recover')
  async recoverPassword(@Body() recoverPasswordDto: RecoverPasswordDto) {
    try {
      await this.authService.recoverPassword(recoverPasswordDto);
      return {
        message: 'Contraseña actualizada exitosamente',
        success: true,
      };
    } catch (error) {
      throw new HttpException(
        {
          message: error.message || 'Error al recuperar contraseña',
          success: false,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
