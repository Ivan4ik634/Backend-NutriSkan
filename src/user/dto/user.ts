export class RegisterDto {
  email: string;
  password: string;
  growth: number;

  weight: number;

  age: number;
}

export class LoginDto {
  email: string;
  password: string;
}
export class editProfileDto {
  email: string;
  password: string;
  avatar: string;
  age: number;
  weight: number;
  growth: number;
}
