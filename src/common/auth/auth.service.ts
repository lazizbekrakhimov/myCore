import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/modules/users/users.service';
import { comparePassword } from 'src/common/utils/bcrypt.util';
import { TokenService } from '../utils/token.util';
import { CreateUserDto } from 'src/modules/users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private blacklist = new Set<string>();

  constructor(
    private readonly usersService: UsersService,
    private readonly tokenService: TokenService,
  ) {}

  private async generateTokens(user: any) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = await this.tokenService.generateAccessToken(payload);
    const refreshToken = await this.tokenService.generateRefreshToken(payload);
    return { accessToken, refreshToken };
  }

  async register(createUserDto: CreateUserDto) {
    const user = await this.usersService.create(null, createUserDto);
    const tokens = await this.generateTokens(user);
    return { user, ...tokens };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await comparePassword(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid credentials');

    const tokens = await this.generateTokens(user);
    return { user, ...tokens };
  }

  async logout(accessToken: string, refreshToken?: string) {
    this.blacklist.add(accessToken);
    if (refreshToken) this.blacklist.add(refreshToken);
    return { message: 'Logged out successfully' };
  }

  isBlacklisted(token: string) {
    return this.blacklist.has(token);
  }

  async refreshToken(refreshToken: string) {
    if (this.blacklist.has(refreshToken)) {
      throw new UnauthorizedException('Refresh token invalidated');
    }

    const payload = await this.tokenService.verifyRefreshToken(refreshToken);
    const accessToken = await this.tokenService.generateAccessToken(payload);
    return { accessToken };
  }
}
