import { Public } from '@/auth/public';
import { PublicHomeStoreResponseSwaggerDto } from '@/http/zod/swagger/public-stores.swagger.dto';
import { ListStoreHomeService } from '@/use-cases/services/stores/list-store-home.service';
import { Controller, Get, HttpCode, Query, Res } from '@nestjs/common';
import {
    ApiOkResponse,
    ApiOperation,
    ApiQuery,
    ApiTags,
} from '@nestjs/swagger';
import { type Response } from 'express';

@Controller('/home/stores')
@Public()
@ApiTags('List Stores')
export class ListStoreHomeController {
  constructor(private listStoreHomeService: ListStoreHomeService) {}

  @Get()
  @HttpCode(200)
  @ApiOperation({
    summary: 'List store Home',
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
    type: PublicHomeStoreResponseSwaggerDto,
    isArray: true,
  })
  async handle(
    @Res({ passthrough: true }) res: Response,
    @Query('name') name?: string,
    @Query('page') page: number = 1,
  ) {

    const { stores, total } = await this.listStoreHomeService.execute(page, name);

    res.setHeader('X-Total-Count', total.toString())

    return stores
  }
}
