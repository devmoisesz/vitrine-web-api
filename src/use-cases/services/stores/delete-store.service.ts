import {
    Injectable,
    NotFoundException
} from '@nestjs/common';
import { StoresRepository } from '@/database/repositories/stores-repository';

@Injectable()
export class DeleteStoreService {
  constructor(private storesRepository: StoresRepository) {}

  async execute(slug: string): Promise<void> {
    const store = await this.storesRepository.findBySlug(slug);

    if (!store) {
      throw new NotFoundException(
        'The requested resource could not be processed.',
      );
    }

    await this.storesRepository.delete(slug);
  }
}