import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import type { CreateRestaurantDto } from './models/create-restaurant.dto';
import { RestaurantService } from './restaurant.service';

@Controller('restaurant')
export class RestaurantController {
  constructor(private restaurantService: RestaurantService) {}

  @HttpCode(201)
  @HttpCode(400)
  @Post()
  create(@Body() body: CreateRestaurantDto) {
    return this.restaurantService.create(body);
  }
}
