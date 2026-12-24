import { CurrentUser } from '@/auth/current-user-decorator';
import { JwtAuthGuard } from '@/auth/jwt-auth.guard';
import { ThrottleByUser } from '@/auth/api-throttler.guard';
import { Throttle } from '@nestjs/throttler';
import { UserPayload } from '@/auth/jwt-payload';
import { GetProfileResponseSwaggerDto } from '@/http/zod/swagger/users.swagger.dto';
import { OutputGetProfileDto } from '@/use-cases/services/users/dtos/get-profile.dto';
import { GetProfileService } from '@/use-cases/services/users/get-profile.service';
import { Controller, Get, HttpCode, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';

@Controller('/me')
@UseGuards(JwtAuthGuard)
@ThrottleByUser()
@Throttle({ default: { limit: 120, ttl: 60000 } })
@ApiTags('Get Profile')
@ApiBearerAuth()
export class GetProfileController {
  constructor(private getProfileService: GetProfileService) {}

  @Get()
  @HttpCode(200)

  @ApiOperation({
    summary: 'Get authenticated user profile',
    description:
      'Retorna as informações de perfil do usuário autenticado no momento.',
  })

  @ApiOkResponse({
    description: 'User profile retrieved successfully.',
    type: GetProfileResponseSwaggerDto,
  })

  @ApiUnauthorizedResponse({
    description: 'Invalid authentication credentials.',
  })
  
  async handle(@CurrentUser() user: UserPayload): Promise<OutputGetProfileDto> {
    const userId = user.sub;

    return await this.getProfileService.execute({
      userId,
    });
  }
}
