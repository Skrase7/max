import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import type { Task } from '@repo/types';
import { PrismaClient } from '@repo/database';
import type { Task as PrismaTask } from '@repo/database';
let tasks: Task[] = [
  {
    id: '1',
    title: 'title 1',
    description: 'description 1',
  },
  {
    id: '2',
    title: 'title 2',
    description: 'description 2',
  },
  {
    id: '3',
    title: 'title 3',
    description: 'description 3',
  },
];

@Injectable()
export class TaskService {
  constructor(private readonly prisma: PrismaClient) {}

  async create(createTaskDto: CreateTaskDto) {
    return this.prisma.task.create({
      data: {
        id: '4e7ad0ce-d84e-4f2c-9836-fa938747b7d8',
        title: 'tt',
        description: 'tt',
        isDone: false,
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
      where: { id: id },
      data: { title: 'updateTaskDto.title' },
    });
  }

  async remove(id: string) {
    return this.prisma.task.delete({ where: { id: id } });
  }
}
