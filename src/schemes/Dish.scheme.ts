import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type DishDocument = HydratedDocument<Dish>;
@Schema()
export class Dish {
  @Prop({ required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  calories: number;

  @Prop({ required: true })
  proteins: number;

  @Prop({ required: true })
  carbohydrates: number;

  @Prop({ required: true })
  fats: number;

  @Prop({ required: true })
  img: string;

  @Prop({ required:true })
  date: string;
}

export const DishSchema = SchemaFactory.createForClass(Dish);
