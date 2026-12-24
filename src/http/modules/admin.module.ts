import { AuthModule } from "@/auth/auth.module";
import { DatabaseModule } from "@/database/database.module";
import { EnvModule } from "@/env/env.module";
import { StorageModule } from "@/storage/storage.module";
import { Module } from "@nestjs/common";
import { ActivateStoreController } from "../controllers/admin/activate-store.controller";
import { DeactivateStoreController } from "../controllers/admin/deactivate-store.controller";
import { EditCategoryController } from "../controllers/admin/edit-category.controller";
import { EditSubcategoryController } from "../controllers/admin/edit-subcategory.controller";
import { ListAllStoresController } from "../controllers/admin/list-all-stores.controller";
import { RegisterCategoryController } from "../controllers/admin/register-category.controller";
import { RegisterStoreController } from "../controllers/admin/register-store.controller";
import { RegisterSubcategoryController } from "../controllers/admin/register-subcategory.controller";
import { SegmentsController } from "../controllers/admin/segments.controller";
import { ActivateStoreService } from "@/use-cases/services/stores/activate-store.service";
import { DeactivateStoreService } from "@/use-cases/services/stores/deactivate-store.service";
import { EditCategoryService } from "@/use-cases/services/products/edit-category.service";
import { EditSubcategoryService } from "@/use-cases/services/products/edit-subcategory.service";
import { ListAllStoresService } from "@/use-cases/services/stores/list-all-stores.service";
import { RegisterCategoryService } from "@/use-cases/services/products/register-category.service";
import { RegisterSubcategoryService } from "@/use-cases/services/products/register-subcategory.service";
import { RegisterStoreService } from "@/use-cases/services/stores/register-store.service";
import { SegmentsService } from "@/use-cases/services/segments/segments.service";
import { SlugGeneratorService } from "@/use-cases/utils/generate-slug.service";
import { DeleteStoreController } from "../controllers/admin/delete-store.controller";
import { DeleteStoreService } from "@/use-cases/services/stores/delete-store.service";

@Module({
    imports: [DatabaseModule, StorageModule, EnvModule, AuthModule],
    controllers: [
        ActivateStoreController,
        DeactivateStoreController,
        EditCategoryController,
        EditSubcategoryController,
        ListAllStoresController,
        RegisterCategoryController,
        RegisterSubcategoryController,
        RegisterStoreController,
        SegmentsController,
        DeleteStoreController
    ],
    providers: [
        ActivateStoreService,
        DeactivateStoreService,
        EditCategoryService,
        EditSubcategoryService,
        ListAllStoresService,
        RegisterCategoryService,
        RegisterSubcategoryService,
        RegisterStoreService,
        SegmentsService,
        SlugGeneratorService,
        DeleteStoreService
    ]
})
export class AdminModule {}