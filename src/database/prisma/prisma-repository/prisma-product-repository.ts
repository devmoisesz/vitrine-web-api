import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import {
  CreateProductInput,
  ProductsRepository,
  UpdateProductInput,
} from '@/database/repositories/products-repository';
import { Prisma, Product } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/client';

@Injectable()
export class PrismaProductsRepository implements ProductsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findManyByStore(
    storeId: string,
    page: number,
    name?: string,
    categoryId?: string,
    subcategoryId?: string,
  ): Promise<{products: Product[], total: number}> {
    const pageSize = 40;

    const where: Prisma.ProductWhereInput = {
      status: 'ATIVO',
      storeId,
      store: {
        status: 'ATIVA',
      },
      categoryId: categoryId ? categoryId : undefined,
      subcategoryId: subcategoryId ? subcategoryId : undefined,
      OR: name
        ? [
            { name: { contains: name, mode: 'insensitive' } },
            { description: { contains: name, mode: 'insensitive' } },
          ]
        : undefined,
    };

    const [products, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        include: {
          store: {
            select: {
              id: true,
              name: true,
              slug: true,
              logo_image_url: true,
            },
          },
          products_images: {
            where: {
              is_main: true,
            },
            select: {
              image_url: true,
            },
          },
        },
        take: pageSize,
        skip: (page - 1) * pageSize,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.product.count({ where }),
    ]);

    return { products, total }
  }

  async findAllByStoreManage(
    storeId: string,
    page: number,
    name?: string,
    categoryId?: string,
    subcategoryId?: string,
    status?: 'ATIVO' | 'INATIVO'
  ): Promise<{products: Product[], total: number}> {
    const pageSize = 40;

    const where: Prisma.ProductWhereInput = {
      storeId,
      store: {
        status: 'ATIVA',
      },
      categoryId: categoryId ? categoryId : undefined,
      subcategoryId: subcategoryId ? subcategoryId : undefined,
      status: status ? status : undefined,
      OR: name
        ? [
            { name: { contains: name, mode: 'insensitive' } },
            { description: { contains: name, mode: 'insensitive' } },
          ]
        : undefined,
    };

    const [products, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        include: {
          store: {
            select: {
              id: true,
              name: true,
              slug: true,
              logo_image_url: true,
            },
          },
          products_images: {
            where: {
              is_main: true,
            },
            select: {
              image_url: true,
            },
          },
        },
        take: pageSize,
        skip: (page - 1) * pageSize,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.product.count({ where }),
    ]);

    return { products, total }
  }

  async findMany(
    page: number,
    name?: string,
    categoryId?: string,
    subcategoryId?: string,
  ): Promise<{ products: Product[]; total: number }> {
    const pageSize = 40;

    const where: Prisma.ProductWhereInput = {
      status: 'ATIVO',
      store: {
        status: 'ATIVA',
      },
      categoryId: categoryId ? categoryId : undefined,
      subcategoryId: subcategoryId ? subcategoryId : undefined,
      OR: name
        ? [
            { name: { contains: name, mode: 'insensitive' } },
            { description: { contains: name, mode: 'insensitive' } },
          ]
        : undefined,
    };

    const [products, total] = await this.prisma.$transaction([
      this.prisma.product.findMany({
        where,
        include: {
          store: {
            select: {
              id: true,
              name: true,
              slug: true,
              logo_image_url: true,
            },
          },
          products_images: {
            where: {
              is_main: true,
            },
            select: {
              image_url: true,
            },
          },
        },
        take: pageSize,
        skip: (page - 1) * pageSize,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.product.count({ where }),
    ]);

    return { products, total };
  }

  async delete(id: string): Promise<void> {
    await this.prisma.product.delete({
      where: {
        id,
      },
    });
  }

  async save(product: UpdateProductInput): Promise<Product> {
    const { id, tags, price, ...productData } = product;
    const updateData: Prisma.ProductUncheckedUpdateInput = {
      ...productData,
    };

    if (typeof price !== 'undefined') {
      updateData.price = new Decimal(price);
    }

    let updatedProduct = await this.prisma.product.update({
      where: { id },
      data: updateData,
    });

    if (typeof tags !== 'undefined') {
      await this.prisma.product.update({
        where: { id },
        data: {
          tags: {
            set: [],
          },
        },
      });

      updatedProduct = await this.prisma.product.update({
        where: { id },
        data: {
          tags: {
            connectOrCreate: tags.map((tagName) => ({
              where: { name: tagName },
              create: { name: tagName },
            })),
          },
        },
      });
    }

    return updatedProduct;
  }

  async activateProduct(id: string, status: 'ATIVO'): Promise<void> {
    await this.prisma.product.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });
  }

  async disableProduct(id: string, status: 'INATIVO'): Promise<void> {
    await this.prisma.product.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });
  }

  async findById(id: string): Promise<Product | null> {
    return await this.prisma.product.findUnique({
      where: {
        id,
      },
      include: {
        store: {
          select: {
            id: true,
            name: true,
            slug: true,
            logo_image_url: true,
          },
        },
      },
    });
  }

  async findManyByIds(ids: string[]): Promise<Product[]> {
    if (ids.length === 0) return [];

    return this.prisma.product.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async findByIdAndStoreSlug(id: string, storeSlug: string): Promise<Product | null> {
    if (!id || !storeSlug) return null;

    return this.prisma.product.findFirst({
      where: { id, store: { slug: storeSlug } },
    });
  }

  async create(data: CreateProductInput): Promise<Product> {
    const { tags, ...productData } = data;

    const product = await this.prisma.product.create({
      data: {
        ...productData,
        price: new Decimal(data.price),
        tags: {
          connectOrCreate: tags.map((tagName) => ({
            where: { name: tagName },
            create: { name: tagName },
          })),
        },
      },
    });

    return product;
  }
}
