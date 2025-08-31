import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Macronutrients } from 'src/schemes/Macronutrients.scheme';

@Injectable()
export class MacronutrientService {
  constructor(
    @InjectModel(Macronutrients.name)
    private readonly macronutrients: Model<Macronutrients>,
  ) {}
  async get(userId: string) {
    return await this.macronutrients.find({ userId });
  }
}
