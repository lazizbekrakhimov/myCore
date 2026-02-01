import {
  ForbiddenException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { User } from 'src/modules/users/entities/user.entity';
import { UserRole } from '../enums/role.enum';

export const ensureEmailUnique = async (
  repo: any,
  email: string,
  excludeUserId?: string,
) => {
  const user = await repo.findOne({ where: { email } });
  if (user && user.id !== excludeUserId) {
    throw new ConflictException('Email already exists');
  }
};

export const ensureUserExists = (user: User | null) => {
  if (!user) throw new NotFoundException('User not found');
  return user;
};

export const canModifyUser = (
  currentUser: User,
  targetUser?: User,
  newRole?: UserRole,
) => {
  if (targetUser?.role === UserRole.OWNER && currentUser.id !== targetUser.id) {
    throw new ForbiddenException('Cannot modify owner user');
  }
  if (newRole === UserRole.OWNER && currentUser.role !== UserRole.OWNER) {
    throw new ForbiddenException('Only owner can assign owner role');
  }
  if (newRole === UserRole.ADMIN && currentUser.role !== UserRole.OWNER) {
    throw new ForbiddenException('Only owner can assign admin role');
  }
  if (
    targetUser &&
    ![UserRole.OWNER, UserRole.ADMIN].includes(currentUser.role) &&
    currentUser.id !== targetUser.id
  ) {
    throw new ForbiddenException('You can only modify your own account');
  }
};

export const isUuid = (id: string): boolean => {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
};
