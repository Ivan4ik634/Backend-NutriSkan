import { Mistral } from '@mistralai/mistralai';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as dayjs from 'dayjs';
import { Model } from 'mongoose';
import { Dish } from 'src/schemes/Dish.scheme';
import { Macronutrients } from 'src/schemes/Macronutrients.scheme';
import { CreateDishDto } from './dto/create-dish.dto';
import { UpdateDishDto } from './dto/update-dish.dto';

@Injectable()
export class DishService {
  constructor(
    @InjectModel('Dish') private readonly dish: Model<Dish>,
    @InjectModel(Macronutrients.name)
    private readonly macronutrients: Model<Macronutrients>,
  ) {}
  async create(createDishDto: CreateDishDto, userId: string) {
    const formattedDate = dayjs().format('YYYY.MM.DD');
    const newDish = await this.dish.create({
      ...createDishDto,
      userId,
      date: formattedDate,
    });
    await this.macronutrients.updateOne(
      { date: formattedDate, userId },
      {
        $inc: {
          calories: createDishDto.calories,
          proteins: createDishDto.proteins,
          carbohydrates: createDishDto.carbohydrates,
          fats: createDishDto.fats,
        },
      },
    );
    return newDish;
  }

  async findAll(userId: string) {
    const dishs = await this.dish.find({ userId });

    return dishs;
  }

  async update(userId: string, id: string, updateDishDto: UpdateDishDto) {
    const dish = await this.dish.findOne({ _id: id });
    if (!dish) throw new Error('Dish not found');
    if (String(dish.userId) !== userId)
      throw new Error('You are not allowed to update this dish');
    await this.dish.updateOne({ _id: id }, { ...updateDishDto });
    return dish;
  }

  async remove(userId: string, id: string) {
    const dish = await this.dish.findOne({ _id: id });
    if (!dish) throw new Error('Dish not found');
    if (String(dish.userId) !== userId)
      throw new Error('You are not allowed to update this dish');
    const formattedDate = dayjs().format('YYYY.MM.DD');
    await this.macronutrients.updateOne(
      { date: formattedDate, userId },
      {
        $inc: {
          calories: -dish.calories,
          proteins: -dish.proteins,
          carbohydrates: -dish.carbohydrates,
          fats: -dish.fats,
        },
      },
    );
    await this.dish.deleteOne({ _id: id });
    return { message: 'Dish deleted' };
  }
  async dishAnalitickFood(body: { img: string }) {
    const text = `
  Определи КБЖУ для всего блюда на фото. Ответ только JSON без текста. Числа с точкой. Формат:
{
  "calories": ...,
  "proteins": ...,
  "carbohydrates": ...,
  "fats": ...
}
  `;

    const apiKey = '85QA00VFe3vTX2AZcDuWSY6n1GVMwqCb';
    console.log(text);
    try {
      const client = new Mistral({ apiKey: apiKey });

      const chatResponse = await client.chat.complete({
        model: 'codestral-2501',
        promptMode: null, // отключаем встроенный системный промпт reasoning
        maxTokens: 50, // ограничиваем размер ответа
        responseFormat: {
          type: 'text', // либо можно использовать JSON-формат, если доступен
        },
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text,
              },
              {
                type: 'image_url',
                imageUrl: body.img,
              },
            ],
          },
        ],
      });
      console.log({
        chatResponse,
        message: chatResponse.choices[0].message.content,
      });
      const pureJsonString = chatResponse.choices[0].message.content
        ?.toString()!
        .replace(/^```json\s*/, '') // Удаляем начало
        .replace(/\s*```$/, ''); // Удаляем конец

      const mistarlResponse = JSON.parse(pureJsonString!);

      return mistarlResponse;
    } catch (err) {
      console.log(err);
      return 'AI асистент не смог ответить на ваш вопрос, перефоткайте блюдо !';
    }
  }
}
