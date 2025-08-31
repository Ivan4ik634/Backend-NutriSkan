import { Module } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Macronutrients,
  MacronutrientsSchema,
} from 'src/schemes/Macronutrients.scheme';
import { User, UserSchema } from 'src/schemes/User.scheme';
import { MacronutrientController } from './macronutrient.controller';
import { MacronutrientCron } from './macronutrient.cron';
import { MacronutrientService } from './macronutrient.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Macronutrients.name, schema: MacronutrientsSchema },
    ]),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [MacronutrientController],
  providers: [MacronutrientService, MacronutrientCron, JwtService],
})
export class MacronutrientModule {}
