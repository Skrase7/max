export class CreateTaskDto {
  title!: string;
  description?: string;
  isDone?: boolean;
  authorId?: string;
  assigneeId?: string;
}
