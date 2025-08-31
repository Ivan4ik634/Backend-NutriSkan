import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MacronutrientsDocument = HydratedDocument<Macronutrients>;
@Schema()
export class Macronutrients {
  @Prop({ required: true })
  userId: string;

  @Prop({ default: 0 })
  calories: number;

  @Prop({ default: 0 })
  proteins: number;

  @Prop({ default: 0 })
  carbohydrates: number;

  @Prop({ default: 0 })
  fats: number;

  @Prop({ default: 0 })
  water: number;

  @Prop({ required: true })
  date: string;
}

export const MacronutrientsSchema =
  SchemaFactory.createForClass(Macronutrients);
