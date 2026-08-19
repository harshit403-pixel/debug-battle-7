/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class AuthenticationService {
    /**
     * Register a new user
     * Creates a new user account and returns access and refresh tokens.
     * @param requestBody
     * @returns any User registered successfully
     * @throws ApiError
     */
    public static postApiUsersRegister(
        requestBody: {
            name: string;
            email: string;
            password: string;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/register',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Invalid registration data`,
            },
        });
    }
    /**
     * Login user
     * Authenticates a user and returns access and refresh tokens.
     * @param requestBody
     * @returns any Login successful
     * @throws ApiError
     */
    public static postApiUsersLogin(
        requestBody: {
            email: string;
            password: string;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/login',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Invalid credentials`,
            },
        });
    }
    /**
     * Refresh access token
     * Uses the refresh token to issue a new access token and refresh token.
     * @param requestBody
     * @returns any Access token refreshed successfully
     * @throws ApiError
     */
    public static postApiUsersRefreshToken(
        requestBody?: {
            refreshToken?: string;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/refresh-token',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Invalid or expired refresh token`,
            },
        });
    }
    /**
     * Logout user
     * Invalidates the refresh token and clears authentication cookies.
     * @param requestBody
     * @returns any Logged out successfully
     * @throws ApiError
     */
    public static postApiUsersLogout(
        requestBody?: {
            refreshToken?: string;
        },
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/users/logout',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                401: `Invalid refresh token`,
            },
        });
    }
}
