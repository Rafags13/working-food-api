import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { CostumerService } from './costumer.service';
import type { CreateCostumerDto } from './models/create-costumer.dto';

@Controller('costumer')
export class CostumerController {
  constructor(private costumerService: CostumerService) {}

  @HttpCode(201)
  @HttpCode(400)
  @Post()
  create(@Body() body: CreateCostumerDto) {
    return this.costumerService.create(body);
  }
}
