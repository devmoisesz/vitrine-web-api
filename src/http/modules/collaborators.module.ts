import { AuthModule } from "@/auth/auth.module";
import { DatabaseModule } from "@/database/database.module";
import { EnvModule } from "@/env/env.module";
import { StorageModule } from "@/storage/storage.module";
import { Module } from "@nestjs/common";
import { ChangeProductImageController } from "../controllers/collaborators/change-product-image.controller";
import { ChangeStoreBannerController } from "../controllers/collaborators/change-store-banner.controller";
import { ChangeStoreLogoController } from "../controllers/collaborators/change-store-logo.controller";
import { DeleteEmployeeController } from "../controllers/collaborators/delete-employee.controller";
import { DeleteProductImageController } from "../controllers/collaborators/delete-product-image.controller";
import { DeleteProductController } from "../controllers/collaborators/delete-product.controller";
import { DeleteStoreBannerController } from "../controllers/collaborators/delete-store-banner.controller";
import { DeleteStoreLogoController } from "../controllers/collaborators/delete-store-logo.controller";
import { EditProductController } from "../controllers/collaborators/edit-product.controller";
import { EditStoreDataController } from "../controllers/collaborators/edit-store-data.controller";
import { ListEmployeesController } from "../controllers/collaborators/list-employees.controller";
import { ListStoreManageProductsController } from "../controllers/collaborators/list-store-manage-products.controller";
import { ListStoreOrdersController } from "../controllers/collaborators/list-store-orders.controller";
import { RegisterCollaboratorController } from "../controllers/collaborators/register-collaborator.controller";
import { RegisterProductController } from "../controllers/collaborators/register-product.controller";
import { RegisterStoreAddressController } from "../controllers/collaborators/register-store-address.controller";
import { SetMainImageController } from "../controllers/collaborators/set-main-image.controller";
import { UpdateStatusProductController } from "../controllers/collaborators/update-status-product.controller";
import { UpdateStoreAddresController } from "../controllers/collaborators/update-store-address.controller";
import { UploadProductImageController } from "../controllers/collaborators/upload-product-image.controller";
import { UploadStoreBannerController } from "../controllers/collaborators/upload-store-banner.controller";
import { UploadStoreLogoController } from "../controllers/collaborators/upload-store-logo.controller";
import { ChangeProductImageService } from "@/use-cases/services/products/change-product-image.service";
import { ChangeStoreBannerService } from "@/use-cases/services/stores/change-store-banner.service";
import { ChangeStoreLogoService } from "@/use-cases/services/stores/change-store-logo.service";
import { DeleteEmployeeService } from "@/use-cases/services/collaborators/delete-employee.service";
import { DeleteProductImageService } from "@/use-cases/services/products/delete-product-image.service";
import { DeleteProductService } from "@/use-cases/services/products/delete-product.service";
import { DeleteStoreBannerService } from "@/use-cases/services/stores/delete-store-banner.service";
import { DeleteStoreLogoService } from "@/use-cases/services/stores/delete-store-logo.service";
import { EditProductService } from "@/use-cases/services/products/edit-product.service";
import { EditStoreDataService } from "@/use-cases/services/stores/edit-store-data.service";
import { ListEmployeeService } from "@/use-cases/services/collaborators/list-employee.service";
import { ListStoreManageProductsService } from "@/use-cases/services/products/list-store-manage-products.service";
import { ListStoreOrdersService } from "@/use-cases/services/order/list-store-orders.service";
import { RegisterCollaboratorService } from "@/use-cases/services/collaborators/register-collaborator.service";
import { RegisterProductService } from "@/use-cases/services/products/register-product.service";
import { RegisterStoreAddressService } from "@/use-cases/services/address/register-store-address.service";
import { SetMainImageService } from "@/use-cases/services/products/set-main-image.service";
import { UpdateStatusProductService } from "@/use-cases/services/products/update-status-product.service";
import { UpdateStoreAddressService } from "@/use-cases/services/address/update-store-address.service";
import { UploadStoreLogoService } from "@/use-cases/services/stores/upload-store-logo.service";
import { UploadStoreBannerService } from "@/use-cases/services/stores/upload-store-banner.service";
import { UploadProductImagesService } from "@/use-cases/services/products/upload-product-image.service";
import { SlugGeneratorService } from "@/use-cases/utils/generate-slug.service";
import { SegmentsService } from "@/use-cases/services/segments/segments.service";

@Module({
    imports: [DatabaseModule, StorageModule, AuthModule, EnvModule],
    controllers: [
        ChangeProductImageController,
        ChangeStoreBannerController,
        ChangeStoreLogoController,
        DeleteEmployeeController,
        DeleteProductImageController,
        DeleteProductController,
        DeleteStoreBannerController,
        DeleteStoreLogoController,
        EditProductController,
        EditStoreDataController,
        ListEmployeesController,
        ListStoreManageProductsController,
        ListStoreOrdersController,
        RegisterCollaboratorController,
        RegisterProductController,
        RegisterStoreAddressController,
        SetMainImageController,
        UpdateStatusProductController,
        UpdateStoreAddresController,
        UploadProductImageController,
        UploadStoreBannerController,
        UploadStoreLogoController
    ],
    providers: [
        ChangeProductImageService,
        ChangeStoreBannerService,
        ChangeStoreLogoService,
        DeleteEmployeeService,
        DeleteProductImageService,
        DeleteProductService,
        DeleteStoreBannerService,
        DeleteStoreLogoService,
        EditProductService,
        EditStoreDataService,
        ListEmployeeService,
        ListStoreManageProductsService,
        ListStoreOrdersService,
        RegisterCollaboratorService,
        RegisterProductService,
        RegisterStoreAddressService,
        SetMainImageService,
        UpdateStatusProductService,
        UpdateStoreAddressService,
        UploadProductImagesService,
        UploadStoreBannerService,
        UploadStoreLogoService,
        SlugGeneratorService,
        SegmentsService
    ]
})
export class CollaboratorsModule {}