import { AuthModule } from "@/auth/auth.module";
import { DatabaseModule } from "@/database/database.module";
import { EnvModule } from "@/env/env.module";
import { StorageModule } from "@/storage/storage.module";
import { Module } from "@nestjs/common";
import { CreateAccountController } from "../controllers/users/create-account.controller";
import { CreateAccountService } from "@/use-cases/services/users/create-account.service";
import { AddProductToCartController } from "../controllers/users/add-product-to-cart.controller";
import { AddProductToCartService } from "@/use-cases/services/cart/add-product-to-cart.service";
import { AuthenticateController } from "../controllers/users/authenticate.controller";
import { AuthenticateService } from "@/use-cases/services/users/authenticate.service";
import { ChangePasswordController } from "../controllers/users/change-password.controller";
import { ChangePasswordService } from "@/use-cases/services/users/change-password.service";
import { DeleteItemCartController } from "../controllers/users/delete-item-cart.controller";
import { DeleteItemCartService } from "@/use-cases/services/cart/delete-item-cart.service";
import { EditSelectedProductService } from "@/use-cases/services/cart/edit-selected-product.service";
import { EditSelectedProductController } from "../controllers/users/edit-selected-product.controller";
import { EditUserDataController } from "../controllers/users/edit-user-data.controller";
import { EditUserDataService } from "@/use-cases/services/users/edit-user-data.service";
import { GetProductService } from "@/use-cases/services/products/get-product.service";
import { GetProductController } from "../controllers/users/get-product.controller";
import { GetProfileService } from "@/use-cases/services/users/get-profile.service";
import { GetProfileController } from "../controllers/users/get-profile.controller";
import { GetStoreProfileController } from "../controllers/users/get-store-profile.controller";
import { GetStoreProfileService } from "@/use-cases/services/stores/get-store-profile.service";
import { GoogleAuthenticateService } from "@/use-cases/services/users/google-authenticate.service";
import { GoogleAuthenticateController } from "../controllers/users/google-authenticate.controller";
import { ListCartProductsController } from "../controllers/users/list-cart-products.controller";
import { ListCartProductsService } from "@/use-cases/services/cart/list-cart-products.service";
import { ListCartsService } from "@/use-cases/services/cart/list-carts.service";
import { ListCartsController } from "../controllers/users/list-carts.controller";
import { ListCategoriesController } from "../controllers/users/list-categories.controller";
import { ListCategoriesService } from "@/use-cases/services/products/list-categories.service";
import { ListOrderProductsService } from "@/use-cases/services/order/list-order-products.service";
import { ListOrderProductsController } from "../controllers/users/list-order-products.controller";
import { ListOrdersController } from "../controllers/users/list-orders.controller";
import { ListOrdersService } from "@/use-cases/services/order/list-orders.service";
import { ListProductsByStoreService } from "@/use-cases/services/products/list-products-by-store.service";
import { ListProductsByStoreController } from "../controllers/users/list-products-by-store.controller";
import { ListProductsController } from "../controllers/users/list-products.controller";
import { ListProductsService } from "@/use-cases/services/products/list-products.service";
import { SegmentsService } from "@/use-cases/services/segments/segments.service";
import { ListSegmentsController } from "../controllers/users/list-segments.controller";
import { ListStoreHomeController } from "../controllers/users/list-store-home.controller";
import { ListStoreHomeService } from "@/use-cases/services/stores/list-store-home.service";
import { ListStoresService } from "@/use-cases/services/stores/list-stores.service";
import { ListStoresController } from "../controllers/users/list-stores.controller";
import { ListSubcategoriesController } from "../controllers/users/list-subcategories.controller";
import { ListSubcategoriesService } from "@/use-cases/services/products/list-subcategories.service";
import { ListUserAddressesService } from "@/use-cases/services/address/list-user-addresses.service";
import { ListUserAddressesController } from "../controllers/users/list-user-addresses.controller";
import { LogoutController } from "../controllers/users/logout.controller";
import { RefreshTokenController } from "../controllers/users/refresh-token.controller";
import { RegisterOrderController } from "../controllers/users/register-order.controller";
import { RegisterOrderService } from "@/use-cases/services/order/register-order.service";
import { RegisterUserAddressService } from "@/use-cases/services/address/register-user-address.service";
import { RegisterUserAddressController } from "../controllers/users/register-user-address.controller";
import { UpdateUserAddresController } from "../controllers/users/update-user-address.controller";
import { UpdateUserAddressService } from "@/use-cases/services/address/update-user-address.service";
import { SlugGeneratorService } from "@/use-cases/utils/generate-slug.service";

@Module({
    imports: [DatabaseModule, StorageModule, EnvModule, AuthModule],
    controllers: [
        CreateAccountController,
        AddProductToCartController,
        AuthenticateController,
        ChangePasswordController,
        DeleteItemCartController,
        EditSelectedProductController,
        EditUserDataController,
        GetProductController,
        GetProfileController,
        GetStoreProfileController,
        GoogleAuthenticateController,
        ListCartProductsController,
        ListCartsController,
        ListCategoriesController,
        ListOrderProductsController,
        ListOrdersController,
        ListProductsByStoreController,
        ListProductsController,
        ListSegmentsController,
        ListStoreHomeController,
        ListStoresController,
        ListSubcategoriesController,
        ListUserAddressesController,
        LogoutController,
        RefreshTokenController,
        RegisterOrderController,
        RegisterUserAddressController,
        UpdateUserAddresController,
    ],
    providers: [
        CreateAccountService,
        AddProductToCartService,
        AuthenticateService,
        ChangePasswordService,
        DeleteItemCartService,
        EditSelectedProductService,
        EditUserDataService,
        GetProductService,
        GetProfileService,
        GetStoreProfileService,
        GoogleAuthenticateService,
        ListCartProductsService,
        ListCartsService,
        ListCategoriesService,
        ListOrderProductsService,
        ListOrdersService,
        ListProductsByStoreService,
        ListProductsService,
        SegmentsService,
        ListStoreHomeService,
        ListStoresService,
        ListSubcategoriesService,
        ListUserAddressesService,
        RegisterOrderService,
        RegisterUserAddressService,
        UpdateUserAddressService,
        SlugGeneratorService
    ]
})
export class UsersModule {}