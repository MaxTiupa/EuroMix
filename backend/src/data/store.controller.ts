import { Controller, Get } from '@nestjs/common';
import { DataService } from './data.service';

@Controller('store')
export class StoreController {
  constructor(private readonly dataService: DataService) {}

  @Get()
  getStore() {
    return this.dataService.data.store;
  }
}
