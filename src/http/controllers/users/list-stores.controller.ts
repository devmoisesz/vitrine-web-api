import { Public } from '@/auth/public';
import { ZodValidationPipes } from '@/http/zod/pipes/zod-validation-pipe';
import { storesQuerySchema, type StoresQuery } from '@/http/zod/schema/segments';
import { PublicStoreResponseSwaggerDto } from '@/http/zod/swagger/public-stores.swagger.dto';
import { ListStoresService } from '@/use-cases/services/stores/list-stores.service';
import { Controller, Get, HttpCode, Query, Res } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { type Response } from 'express';

@Controller('/stores')
@Public()
@ApiTags('List Stores')
export class ListStoresController {
  constructor(private listStoresService: ListStoresService) {}

  @Get()
  @HttpCode(200)
  @ApiOperation({
    summary: 'List stores',
    description:
      'Retorna uma lista paginada de lojas. É possível filtrar pelo nome da loja.',
  })
  @ApiQuery({
    name: 'name',
    required: false,
    description: 'Search stores by name.',
    example: 'Moda Fashion',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number for pagination.',
    example: 1,
  })
  @ApiOkResponse({
    description: 'Stores retrieved successfully.',
    type: PublicStoreResponseSwaggerDto,
    isArray: true,
  })
  @ApiQuery({ name: 'segments', required: false, description: 'Slugs separados por vírgula; corresponde a pelo menos um segmento.' })
  async handle(
    @Res({ passthrough: true }) res: Response,
    @Query(new ZodValidationPipes(storesQuerySchema)) query: StoresQuery,
  ) {
    const { stores, total } = await this.listStoresService.execute(query.page, query.name, query.segments);

    res.setHeader('X-Total-Count', total.toString())

    return stores
  }
}
