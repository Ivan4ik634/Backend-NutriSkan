import { Module } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Macronutrients,
  MacronutrientsSchema,
} from 'src/schemes/Macronutrients.scheme';
import { WaterController } from './water.controller';
import { WaterService } from './water.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Macronutrients.name, schema: MacronutrientsSchema },
    ]),
  ],
  controllers: [WaterController],
  providers: [WaterService, JwtService],
})
export class WaterModule {}
