import { Module } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { DishSchema } from 'src/schemes/Dish.scheme';
import {
  Macronutrients,
  MacronutrientsSchema,
} from 'src/schemes/Macronutrients.scheme';
import { DishController } from './dish.controller';
import { DishService } from './dish.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Dish', schema: DishSchema }]),
    MongooseModule.forFeature([
      { name: Macronutrients.name, schema: MacronutrientsSchema },
    ]),
  ],
  controllers: [DishController],
  providers: [DishService, JwtService],
})
export class DishModule {}
