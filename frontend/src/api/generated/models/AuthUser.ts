/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
export type AuthUser = {
    id?: string;
    name?: string;
    email?: string;
    role?: AuthUser.role;
};
export namespace AuthUser {
    export enum role {
        USER = 'user',
        ADMIN = 'admin',
    }
}

