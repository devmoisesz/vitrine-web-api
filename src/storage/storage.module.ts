import { Module } from '@nestjs/common';
import { StorageService } from './storage.service';
import { CloudinaryStorageService } from './cloudinary/cloudinary-storage.service';
import { EnvModule } from '@/env/env.module';

@Module({
  imports: [EnvModule],
  providers: [
    {
      provide: StorageService,
      useClass: CloudinaryStorageService, 
    },
  ],
  exports: [StorageService],
})
export class StorageModule {}