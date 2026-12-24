import { AdminAccessGuard } from '@/auth/authorization/admin-access.guard';
import { JwtAuthGuard } from '@/auth/jwt-auth.guard';
import { DeleteStoreService } from '@/use-cases/services/stores/delete-store.service';
import { Controller, Delete, HttpCode, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam, ApiUnauthorizedResponse, ApiNotFoundResponse } from '@nestjs/swagger';

@Controller('/store/:slug')
@UseGuards(JwtAuthGuard, AdminAccessGuard)
  @ApiTags('Deactivate Store')
  @ApiBearerAuth()
export class DeleteStoreController {
  constructor(private deleteStoreService: DeleteStoreService) {}

  @Delete()
  @HttpCode(200)

  @ApiOperation({
    summary: 'Delete store',
    description:
      'Deletar loja.',
  })

  @ApiParam({
    name: 'slug',
    description: 'Store slug.',
    example: 'my-store',
  })

  @ApiUnauthorizedResponse({
    description:
      'Invalid authentication credentials.',
  })

  @ApiNotFoundResponse({
    description:
      'The requested resource could not be processed',
  })

  async handle(@Param('slug') slug: string): Promise<void> {
    await this.deleteStoreService.execute(slug);
  }
}
