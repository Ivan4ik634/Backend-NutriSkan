import { Controller, Get, UseGuards } from '@nestjs/common';
import { CurrectUser } from 'src/common/decorators/userCurrect.decorator';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { MacronutrientService } from './macronutrient.service';

@Controller('macronutrient')
export class MacronutrientController {
  constructor(private readonly macronutrientService: MacronutrientService) {}
  @Get()
  @UseGuards(AuthGuard)
  async getMacronutrient(@CurrectUser() userId: string) {
    return this.macronutrientService.get(userId);
  }
}
