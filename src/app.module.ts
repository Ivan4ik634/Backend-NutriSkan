import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { DishModule } from './dish/dish.module';
import { UploadModule } from './upload/upload.module';
import { UserModule } from './user/user.module';
import { MacronutrientModule } from './macronutrient/macronutrient.module';
import { WaterModule } from './water/water.module';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    MongooseModule.forRoot(
      'mongodb+srv://admin:wwwwww@db.qovcw1d.mongodb.net/?retryWrites=true&w=majority&appName=DB',
    ),
    UserModule,
    UploadModule,
    DishModule,
    MacronutrientModule,
    WaterModule,
  ],
})
export class AppModule {}
