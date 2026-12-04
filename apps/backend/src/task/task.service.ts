import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Task as PrismaTask } from '@repo/database';

@Injectable()
export class TaskService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTaskDto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        title: createTaskDto.title,
        description: createTaskDto.description,
        isDone: createTaskDto.isDone,
        authorId: createTaskDto.authorId,
        assigneeId: createTaskDto.assigneeId,
      },
    });
  }

  async findAll(): Promise<PrismaTask[]> {
    return this.prisma.task.findMany();
  }

  async findOne(id: string) {
    return this.prisma.task.findUnique({ where: { id: id } });
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) {
    return this.prisma.task.update({
      where: { id },
      data: {
        ...(updateTaskDto.title !== undefined ? { title: updateTaskDto.title } : {}),
        ...(updateTaskDto.description !== undefined
          ? { description: updateTaskDto.description }
          : {}),
        ...(updateTaskDto.isDone !== undefined ? { isDone: updateTaskDto.isDone } : {}),
        ...(updateTaskDto.authorId !== undefined ? { authorId: updateTaskDto.authorId } : {}),
        ...(updateTaskDto.assigneeId !== undefined
          ? { assigneeId: updateTaskDto.assigneeId }
          : {}),
      },
    });
  }

  async remove(id: string) {
    return this.prisma.task.delete({ where: { id } });
  }
}
