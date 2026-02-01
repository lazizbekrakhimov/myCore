import { Controller, Post, Body, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/modules/users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import express from 'express';
import { successRes } from '../utils/response.util';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(
    @Body() createUserDto: CreateUserDto,
    @Res() res: express.Response,
  ) {
    const result = await this.authService.register(createUserDto);
    return successRes(res, result, 201);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto, @Res() res: express.Response) {
    const result = await this.authService.login(loginDto);
    return successRes(res, result, 201);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout(
    @Req() req: express.Request,
    @Body('refreshToken') refreshToken: string,
  ) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return { message: 'No token provided' };
    return this.authService.logout(token, refreshToken);
  }

  @Post('refresh')
  async refresh(@Body('refreshToken') refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }
}
