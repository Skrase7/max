export class CreateUserDto {
  login: string;
  password: string;
  name: string;
  birthdate?: Date;
  roleId: string;
}
