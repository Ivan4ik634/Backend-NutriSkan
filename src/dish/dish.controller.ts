import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrectUser } from 'src/common/decorators/userCurrect.decorator';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { DishService } from './dish.service';
import { CreateDishDto } from './dto/create-dish.dto';
import { UpdateDishDto } from './dto/update-dish.dto';

@Controller('dish')
export class DishController {
  constructor(private readonly dishService: DishService) {}

  @Post()
  @UseGuards(AuthGuard)
  create(@CurrectUser() userId: string, @Body() createDishDto: CreateDishDto) {
    return this.dishService.create(createDishDto, userId);
  }

  @Get()
  @UseGuards(AuthGuard)
  findAll(@CurrectUser() userId: string) {
    return this.dishService.findAll(userId);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  update(
    @CurrectUser() userId: string,
    @Param('id') id: string,
    @Body() updateDishDto: UpdateDishDto,
  ) {
    return this.dishService.update(userId, id, updateDishDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@CurrectUser() userId: string, @Param('id') id: string) {
    return this.dishService.remove(userId, id);
  }
  @Post('/analitick')
  async dishAnalitickFood(@Body() body: { img: string }) {
    return this.dishService.dishAnalitickFood(body);
  }
}
