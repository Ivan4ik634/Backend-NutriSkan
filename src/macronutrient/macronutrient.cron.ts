import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Cron } from '@nestjs/schedule';
import * as dayjs from 'dayjs';
import { Model } from 'mongoose';
import { Macronutrients } from 'src/schemes/Macronutrients.scheme';
import { User } from 'src/schemes/User.scheme';

@Injectable()
export class MacronutrientCron {
  constructor(
    @InjectModel(Macronutrients.name)
    private readonly macronutrients: Model<Macronutrients>,
    @InjectModel(User.name)
    private readonly user: Model<User>,
  ) {}
  @Cron('0 0 * * *') // каждый день в 00:00
  async handleMacronutrient() {
    const users = await this.user.find();
    const formattedDate = dayjs().format('YYYY.MM.DD');

    for (const user of users) {
      await this.macronutrients.create({
        date: formattedDate,
        userId: String(user._id),
      });
    }
  }
}
