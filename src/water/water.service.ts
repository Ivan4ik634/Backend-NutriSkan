import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as dayjs from 'dayjs';
import { Model } from 'mongoose';
import { Macronutrients } from 'src/schemes/Macronutrients.scheme';

@Injectable()
export class WaterService {
  constructor(
    @InjectModel('Macronutrients')
    private readonly macronutrients: Model<Macronutrients>,
  ) {}

  async add(userId: string) {
    const formattedDate = dayjs().format('YYYY.MM.DD');

    const macronutrients = await this.macronutrients.findOne({
      userId: userId,
      date: formattedDate,
    });
    if (macronutrients === null) return;
    macronutrients.water += 250;
    await macronutrients.save();
  }
  async minus(userId: string) {
    const formattedDate = dayjs().format('YYYY.MM.DD');

    const macronutrients = await this.macronutrients.findOne({
      userId: userId,
      date: formattedDate,
    });
    if (macronutrients === null) return;
    macronutrients.water -= 250;
    await macronutrients.save();
  }
}
