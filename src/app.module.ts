import { Module } from '@nestjs/common';
import { CommunitiesModule } from './core/communities/communities.module';

@Module({
  imports: [CommunitiesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}