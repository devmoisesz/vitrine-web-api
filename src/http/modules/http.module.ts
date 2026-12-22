import { Module } from "@nestjs/common";
import { UsersModule } from "./users.module";
import { CollaboratorsModule } from "./collaborators.module";
import { AdminModule } from "./admin.module";


@Module({
  imports: [UsersModule, CollaboratorsModule, AdminModule]
})
export class HttpModule {}
