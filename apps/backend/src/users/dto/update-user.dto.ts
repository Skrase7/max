import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto.js';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  login?: string;
  name?: string;
  birthdate?: Date;
  roleId?: string;
}
