import { Controller, Post, UseGuards } from '@nestjs/common';
import { CurrectUser } from 'src/common/decorators/userCurrect.decorator';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { WaterService } from './water.service';

@Controller('water')
export class WaterController {
  constructor(private readonly waterService: WaterService) {}

  @Post('add')
  @UseGuards(AuthGuard)
  addWater(@CurrectUser() userId: string) {
    return this.waterService.add(userId);
  }
  @Post('minus')
  @UseGuards(AuthGuard)
  minusWater(@CurrectUser() userId: string) {
    return this.waterService.minus(userId);
  }
}
