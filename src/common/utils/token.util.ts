import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Response } from 'express';
import { config } from 'src/config/db.config';

@Injectable()
export class TokenService {
  constructor(private readonly jwt: JwtService) {}

  async generateAccessToken(payload: any): Promise<string> {
    return this.jwt.signAsync(payload, {
      secret: config.TOKEN.ACCESS_KEY,
      expiresIn: config.TOKEN.ACCESS_TIME,
    });
  }

  async generateRefreshToken(payload: any): Promise<string> {
    return this.jwt.signAsync(payload, {
      secret: config.TOKEN.REFRESH_KEY,
      expiresIn: config.TOKEN.REFRESH_TIME,
    });
  }

  async verifyAccessToken(token: string) {
    return this.jwt.verifyAsync(token, { secret: config.TOKEN.ACCESS_KEY });
  }

  async verifyRefreshToken(token: string) {
    return this.jwt.verifyAsync(token, { secret: config.TOKEN.REFRESH_KEY });
  }

  async writeCookie(res: Response, key: string, value: string, time: number) {
    res.cookie(key, value, {
      httpOnly: true,
      secure: true,
      maxAge: time * 1000,
    });
  }
}
