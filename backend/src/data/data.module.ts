import { Global, Module } from '@nestjs/common';
import { DataService } from './data.service';
import { StoreController } from './store.controller';

@Global()
@Module({
  controllers: [StoreController],
  providers: [DataService],
  exports: [DataService],
})
export class DataModule {}
