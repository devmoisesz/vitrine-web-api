import { beforeEach, describe, expect, it } from 'vitest';
import { NotFoundException } from '@nestjs/common';
import { StoresInMemoryRepository } from '../../../../test/in-memory-repository/stores-in-memory-repository';
import { makeWhatsapp } from '../../../../test/factories/make-whatsapp';
import { faker } from '@faker-js/faker';
import { DeleteStoreService } from './delete-store.service';

let storesRepository: StoresInMemoryRepository;
let sut: DeleteStoreService;

describe('Delete Store Service', () => {
  beforeEach(() => {
    storesRepository = new StoresInMemoryRepository();

    sut = new DeleteStoreService(storesRepository);
  });

  it('should be possible to delete a store', async () => {

    const store = await storesRepository.create({
      name: faker.company.name(),
      slug: 'slug',
      whatsapp: makeWhatsapp(),
    });

    await sut.execute(store.slug);

    const storeDeleted = await storesRepository.findById(store.id);

    expect(storeDeleted).toBeNull()
  });

  it('should not allow the immediate deletion of a non-existent store..', async () => {
    await expect(() => sut.execute('not exists')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
