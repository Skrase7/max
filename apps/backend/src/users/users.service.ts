import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { User as PrismaUser } from '@repo/database';
import bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<PrismaUser> {
    return this.prisma.user.create({
      data: {
        login: createUserDto.login,
        password: await bcrypt.hash(createUserDto.password, 8),
        name: createUserDto.name,
        birthdate: createUserDto.birthdate,
        roleId: createUserDto.roleId,
      },
    });
  }

  async findAll(): Promise<PrismaUser[]> {
    return this.prisma.user.findMany();
  }

  async findOne(id: string): Promise<PrismaUser | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<PrismaUser> {
    return this.prisma.user.update({
      where: { id },
      data: {
        ...(updateUserDto.name !== undefined ? { name: updateUserDto.name } : {}),
        ...(updateUserDto.login !== undefined
          ? { login: updateUserDto.login }
          : {}),
        ...(updateUserDto.password !== undefined
          ? { password: await bcrypt.hash(updateUserDto.password, 8) }
          : {}),
        ...(updateUserDto.roleId !== undefined ? { roleId: updateUserDto.roleId } : {}),
        ...(updateUserDto.birthdate !== undefined
          ? { birthdate: updateUserDto.birthdate }
          : {}),
      },
    });
  }

  async remove(id: string): Promise<PrismaUser> {
    return this.prisma.user.delete({ where: { id } });
  }
}
