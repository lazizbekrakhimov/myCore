import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { existsSync, mkdirSync, unlink, writeFile } from 'fs';
import { join } from 'path';
import type { Express } from 'express';

@Injectable()
export class FileService {
  private uploadPath = join(process.cwd(), 'uploads');

  async upload(file: Express.Multer.File): Promise<string> {
    try {
      if (!existsSync(this.uploadPath)) {
        mkdirSync(this.uploadPath, { recursive: true });
      }

      const fileName = `${Date.now()}_${file.originalname}`;
      const fullPath = join(this.uploadPath, fileName);

      await new Promise<void>((res, rej) => {
        writeFile(fullPath, file.buffer, (err) => {
          if (err) rej(err);
          res();
        });
      });

      return `/uploads/${fileName}`;
    } catch (e) {
      throw new InternalServerErrorException('File upload error');
    }
  }

  async delete(path: string): Promise<void> {
    const realPath = join(process.cwd(), path);

    if (!existsSync(realPath)) {
      throw new BadRequestException('File not found');
    }

    await new Promise<void>((res, rej) => {
      unlink(realPath, (err) => {
        if (err) rej(err);
        res();
      });
    });
  }
}
