import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRole } from 'src/common/enums/role.enum';
import { hashPassword } from 'src/common/utils/bcrypt.util';
import {
  ensureEmailUnique,
  ensureUserExists,
  canModifyUser,
  isUuid,
} from 'src/common/utils/user-validation.util';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(currentUser: User | null, dto: CreateUserDto): Promise<User> {
    await ensureEmailUnique(this.userRepository, dto.email);

    if (!currentUser && [UserRole.ADMIN, UserRole.OWNER].includes(dto.role)) {
      throw new ForbiddenException('Cannot register as admin or owner');
    }

    if (currentUser) {
      canModifyUser(currentUser, undefined, dto.role);
    }

    const hashedPassword = await hashPassword(dto.password);
    const user = this.userRepository.create({
      ...dto,
      password: hashedPassword,
    });
    return this.userRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  async findById(id: string): Promise<User> {
    if (!isUuid(id)) {
      throw new ForbiddenException('Invalid user ID');
    }

    const user = await this.userRepository.findOne({ where: { id } });
    return ensureUserExists(user);
  }

  async update(
    id: string,
    currentUser: User,
    dto: UpdateUserDto,
  ): Promise<User> {
    const user = await this.findById(id);
    canModifyUser(currentUser, user, dto.role);

    if (dto.email && dto.email !== user.email) {
      await ensureEmailUnique(this.userRepository, dto.email, user.id);
    }

    if (dto.password) {
      dto.password = await hashPassword(dto.password);
    }

    Object.assign(user, dto);
    return this.userRepository.save(user);
  }

  async remove(id: string, currentUser: User): Promise<boolean> {
    const user = await this.findById(id);
    canModifyUser(currentUser, user);

    if (user.role === UserRole.OWNER) {
      throw new ForbiddenException('Cannot delete owner user');
    }

    await this.userRepository.remove(user);
    return currentUser.id === user.id;
  }
}
