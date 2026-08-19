import { OpenAPI } from "./generated";
import { AuthenticationService } from "./generated/services/AuthenticationService";
import { CartService } from "./generated/services/CartService";
import { OrdersService } from "./generated/services/OrdersService";
import { ProductsService } from "./generated/services/ProductsService";
import { authStore, type AuthUser } from "./auth-store";
import "./interceptors";

const configuredApiUrl =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const apiRoot = configuredApiUrl.replace(/\/api\/?$/, "").replace(/\/$/, "");

OpenAPI.BASE = apiRoot;
OpenAPI.WITH_CREDENTIALS = true;
OpenAPI.CREDENTIALS = "include";
OpenAPI.TOKEN = async () => authStore.getAccessToken() ?? "";

export type User = AuthUser;

export type Product = {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl: string;
  createdAt?: string;
  updatedAt?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Cart = {
  _id?: string;
  user?: string;
  items: CartItem[];
};

export type OrderItem = {
  product: Product;
  quantity: number;
  price: number;
};

export type Order = {
  _id: string;
  user: string;
  items: OrderItem[];
  totalAmount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt?: string;
  updatedAt?: string;
};

export type CreateProductRequest = {
  name: string;
  description?: string;
  price: number;
  category: string;
  stock?: number;
  imageUrl?: string;
};

export type UpdateProductRequest = Partial<CreateProductRequest>;

export type AddCartItemRequest = {
  productId: string;
  quantity: number;
};

type ApiEnvelope<T> = {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
};

type AuthData = {
  user: User;
  accessToken: string;
  refreshToken: string;
};

type RefreshData = {
  accessToken: string;
  refreshToken: string;
};

export const registerUser = async (body: {
  name: string;
  email: string;
  password: string;
}): Promise<ApiEnvelope<AuthData>> =>
  (await AuthenticationService.postApiUsersRegister(body)) as ApiEnvelope<AuthData>;

export const loginUser = async (body: {
  email: string;
  password: string;
}): Promise<ApiEnvelope<AuthData>> =>
  (await AuthenticationService.postApiUsersLogin(body)) as ApiEnvelope<AuthData>;

export const refreshToken = async (
  body?: { refreshToken?: string }
): Promise<ApiEnvelope<RefreshData>> =>
  (await AuthenticationService.postApiUsersRefreshToken(body)) as ApiEnvelope<RefreshData>;

export const logoutUser = async (
  body?: { refreshToken?: string }
): Promise<ApiEnvelope<null>> =>
  (await AuthenticationService.postApiUsersLogout(body)) as ApiEnvelope<null>;

export const getProducts = async (params?: {
  category?: string;
  search?: string;
}): Promise<ApiEnvelope<Product[]>> =>
  (await ProductsService.getApiProducts(params?.category, params?.search)) as ApiEnvelope<Product[]>;

export const getProductById = async (
  id: string
): Promise<ApiEnvelope<Product>> =>
  (await ProductsService.getApiProducts1(id)) as ApiEnvelope<Product>;

export const createProduct = async (
  body: CreateProductRequest
): Promise<ApiEnvelope<Product>> =>
  (await ProductsService.postApiProducts(body)) as ApiEnvelope<Product>;

export const updateProduct = async (
  id: string,
  body: UpdateProductRequest
): Promise<ApiEnvelope<Product>> =>
  (await ProductsService.putApiProducts(id, body)) as ApiEnvelope<Product>;

export const deleteProduct = async (
  id: string
): Promise<ApiEnvelope<{ id: string }>> =>
  (await ProductsService.deleteApiProducts(id)) as ApiEnvelope<{ id: string }>;

export const getCart = async (): Promise<ApiEnvelope<Cart>> =>
  (await CartService.getApiCart()) as ApiEnvelope<Cart>;

export const addItemToCart = async (
  body: AddCartItemRequest
): Promise<ApiEnvelope<Cart>> =>
  (await CartService.postApiCart(body)) as ApiEnvelope<Cart>;

export const placeOrder = async (): Promise<ApiEnvelope<Order>> =>
  (await OrdersService.postApiOrders()) as ApiEnvelope<Order>;

export const getOrderHistory = async (): Promise<ApiEnvelope<Order[]>> =>
  (await OrdersService.getApiOrders()) as ApiEnvelope<Order[]>;

export { authStore };
