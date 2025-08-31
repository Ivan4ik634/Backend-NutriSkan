import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as dayjs from 'dayjs';

import { Model } from 'mongoose';
import { Macronutrients } from 'src/schemes/Macronutrients.scheme';
import { User } from 'src/schemes/User.scheme';
import { editProfileDto, LoginDto, RegisterDto } from './dto/user';
@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly user: Model<User>,
    private readonly jwt: JwtService,
    @InjectModel(Macronutrients.name)
    private readonly macronutrients: Model<Macronutrients>,
  ) {}
  async register(dto: RegisterDto) {
    const userEmail = await this.user.findOne({
      email: dto.email,
    });
    if (userEmail)
      return {
        message: 'A user with this name or email already exists',
      };

    const newUser = await this.user.create({ ...dto });
    const formattedDate = dayjs().format('YYYY.MM.DD');
    await this.macronutrients.create({
      userId: newUser._id,
      date: formattedDate,
    });

    const token = await this.jwt.signAsync(
      { _id: newUser._id },
      { secret: 'secret', expiresIn: '30d' },
    );
    return { token };
  }
  async login(dto: LoginDto) {
    const userEmail = await this.user.findOne({ email: dto.email });
    if (userEmail) {
      if (userEmail.password === dto.password) {
        const token = await this.jwt.signAsync(
          { _id: userEmail._id },
          { secret: 'secret', expiresIn: '30d' },
        );
        return { token };
      }
    }

    return { message: 'Incorrect login or password' };
  }

  async editProfile(userId: string, dto: editProfileDto) {
    const userEmail = await this.user.findOne({ email: dto.email });
    if (userEmail) return { message: 'Name not found' };
    const user = await this.user.findById(userId);
    if (!user) return { message: 'User not found' };
    const data = {
      ...dto,
      email: dto.email === '' ? user.email : dto.email,
    };
    const userUpdate = await this.user.findByIdAndUpdate(userId, {
      ...data,
    });

    return { userUpdate };
  }

  async profile(userId: string) {
    const profile = await this.user.findById(userId);
    return profile;
  }
}
