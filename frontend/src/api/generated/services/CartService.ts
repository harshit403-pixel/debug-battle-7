/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CartItemInput } from '../models/CartItemInput';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class CartService {
    /**
     * Add item to cart
     * Adds a product and quantity to the authenticated user's cart.
     * @param requestBody
     * @returns any Item added to cart successfully
     * @throws ApiError
     */
    public static postApiCart(
        requestBody: CartItemInput,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/cart',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Authentication required`,
                404: `Product not found`,
            },
        });
    }
    /**
     * Get current user's cart
     * Returns the authenticated user's shopping cart.
     * @returns any Cart fetched successfully
     * @throws ApiError
     */
    public static getApiCart(): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/cart',
            errors: {
                401: `Authentication required`,
            },
        });
    }
}
