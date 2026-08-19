/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ProductsService {
    /**
     * Get all products
     * Returns all products with optional category and search filters.
     * @param category Filter products by category.
     * @param search Search products by name or description.
     * @returns any Products fetched successfully
     * @throws ApiError
     */
    public static getApiProducts(
        category?: string,
        search?: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products',
            query: {
                'category': category,
                'search': search,
            },
            errors: {
                500: `Server error`,
            },
        });
    }
    /**
     * Create a product
     * Creates a new product. Admin access required.
     * @param requestBody
     * @returns any Product created successfully
     * @throws ApiError
     */
    public static postApiProducts(
        requestBody: {
            name: string;
            description?: string;
            price: number;
            category: string;
            stock?: number;
            imageUrl?: string;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/products',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Authentication required`,
                403: `Admin access required`,
            },
        });
    }
    /**
     * Get product by ID
     * @param id Product MongoDB ID.
     * @returns any Product fetched successfully
     * @throws ApiError
     */
    public static getApiProducts1(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/products/{id}',
            path: {
                'id': id,
            },
            errors: {
                404: `Product not found`,
            },
        });
    }
    /**
     * Update product
     * Updates a product. Admin access required.
     * @param id
     * @param requestBody
     * @returns any Product updated successfully
     * @throws ApiError
     */
    public static putApiProducts(
        id: string,
        requestBody: {
            name?: string;
            description?: string;
            price?: number;
            category?: string;
            stock?: number;
            imageUrl?: string;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/products/{id}',
            path: {
                'id': id,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Authentication required`,
                403: `Admin access required`,
                404: `Product not found`,
            },
        });
    }
    /**
     * Delete product
     * Deletes a product. Admin access required.
     * @param id
     * @returns any Product deleted successfully
     * @throws ApiError
     */
    public static deleteApiProducts(
        id: string,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/products/{id}',
            path: {
                'id': id,
            },
            errors: {
                401: `Authentication required`,
                403: `Admin access required`,
                404: `Product not found`,
            },
        });
    }
}
