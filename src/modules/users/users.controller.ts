import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Res,
} from '@nestjs/common';
import express from 'express';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { AdminGuard } from 'src/common/guards/admin.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';
import { User } from './entities/user.entity';
import { successRes } from 'src/common/utils/response.util';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @UseGuards(AdminGuard)
  async create(
    @CurrentUser() currentUser: User,
    @Body() createUserDto: CreateUserDto,
    @Res() res: express.Response,
  ) {
    const user = await this.usersService.create(currentUser, createUserDto);
    return successRes(res, user);
  }

  @Get()
  @UseGuards(AdminGuard)
  async findAll(@Res() res: express.Response) {
    const users = await this.usersService.findAll();
    return successRes(res, users);
  }

  @Get('profile')
  async getProfile(@CurrentUser() user: User, @Res() res: express.Response) {
    const profile = await this.usersService.findById(user.id);
    return successRes(res, profile);
  }

  @Get(':id')
  @UseGuards(AdminGuard)
  async findOne(@Param('id') id: string, @Res() res: express.Response) {
    const user = await this.usersService.findById(id);
    return successRes(res, user);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @CurrentUser() currentUser: User,
    @Body() updateUserDto: UpdateUserDto,
    @Res() res: express.Response,
  ) {
    const user = await this.usersService.update(id, currentUser, updateUserDto);
    return successRes(res, user);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @CurrentUser() currentUser: User,
    @Res() res: express.Response,
  ) {
    const isOwnAccount = await this.usersService.remove(id, currentUser);

    if (isOwnAccount) {
      return successRes(res, { message: 'Account deleted. Please logout.' });
    }

    return successRes(res, {});
  }
}
