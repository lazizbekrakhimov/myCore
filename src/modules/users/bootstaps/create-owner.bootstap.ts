import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UserRole } from 'src/common/enums/role.enum';
import { hashPassword } from 'src/common/utils/bcrypt.util';
import { config } from 'src/config/db.config';

@Injectable()
export class OwnerBootstrap implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    const email = config.OWNER_EMAIL;
    const password = config.OWNER_PASSWORD;
    const name = config.OWNER_NAME;

    if (!email || !password || !name) {
      console.warn(
        "OWNER_EMAIL, OWNER_PASSWORD, or OWNER_NAME is missing in '.env'. Owner will NOT be created.",
      );
      return;
    }

    try {
      const ownerExists = await this.userRepository.findOne({
        where: { email },
      });

      if (!ownerExists) {
        const hashedPassword = await hashPassword(password);
        const owner = this.userRepository.create({
          name,
          email,
          role: UserRole.OWNER,
          password: hashedPassword,
        });

        await this.userRepository.save(owner);
        console.log(`Owner created successfully: {
           name: ${name},
           email: ${email},
           password: ${hashedPassword},
           role: ${UserRole.OWNER}`);
      }
    } catch (error) {
      console.error('Error creating owner:', error.message);
    }
  }
}
