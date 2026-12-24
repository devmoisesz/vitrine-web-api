import { RequireRoles } from '@/auth/authorization/roles.decorator';
import { StoreAccessGuard } from '@/auth/authorization/store-access.guard';
import { JwtAuthGuard } from '@/auth/jwt-auth.guard';
import { ZodValidationPipes } from '@/http/zod/pipes/zod-validation-pipe';
import {
  type EditProductBodySchema,
  editProductBodySchema,
} from '@/http/zod/schema/products';
import { EditProductBodySwaggerDto } from '@/http/zod/swagger/products.swagger.dto';
import { EditProductService } from '@/use-cases/services/products/edit-product.service';
import {
  Body,
  Controller,
  HttpCode,
  Param,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiBody, ApiUnauthorizedResponse, ApiNotFoundResponse, ApiBadRequestResponse, ApiConflictResponse } from '@nestjs/swagger';

@Controller('/stores/:slug/products/:productId')
@RequireRoles('FUNCIONARIO', 'PROPRIETARIO')
@UseGuards(JwtAuthGuard, StoreAccessGuard)
@ApiTags('Edit Product')
@ApiBearerAuth()
export class EditProductController {
  constructor(private editProductService: EditProductService) {}

  @Put()
  @HttpCode(204)
  @ApiOperation({
    summary: 'Edit product data',
    description:
      'Atualiza informações do produto, como nome, preço, estoque, categoria, subcategoria, tamanhos e tags.',
  })

  @ApiBody({
    type: EditProductBodySwaggerDto,
  })

  @ApiUnauthorizedResponse({
    description:
      'Invalid authentication credentials.',
  })

  @ApiNotFoundResponse({
    description:
      'The requested resource could not be processed. Product, category or subcategory not found.',
  })

  @ApiBadRequestResponse({
    description:
      'Invalid request data.',
  })

  @ApiConflictResponse({
    description:
      'Unable to complete the requested operation.',
  })
  async handle(
    @Body(new ZodValidationPipes(editProductBodySchema))
    body: EditProductBodySchema,

    @Param('productId') productId: string,
    @Param('slug') slug: string,
  ) {
    await this.editProductService.execute(slug, productId, {
      newNameProduct: body.newNameProduct,
      newTags: body.newTags,
      newDescription: body.newDescription,
      newPrice: body.newPrice,
      newSizes: body.newSizes,
      newStock: body.newStock,
      newCategory: body.newCategory,
      newSubcategory: body.newSubcategory,
    });
  }
}
