import { APIRequestContext, APIResponse } from '@playwright/test';
import { API_CONFIG } from '../constants/apiConfig';
import { ROUTES } from '../endpoints/routes';

export class PostClient {
    constructor(
        private readonly request: APIRequestContext
    ) { }

    async getPosts(): Promise<APIResponse> {
        return this.request.get(
            `${API_CONFIG.BASE_URL}${ROUTES.POSTS}`
        );
    }
    async getPostById(id: number): Promise<APIResponse> {
        return this.request.get(
            `${API_CONFIG.BASE_URL}${ROUTES.POSTS}/${id}`
        );

    }
}