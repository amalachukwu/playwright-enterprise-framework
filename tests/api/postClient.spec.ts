import { test, expect } from '@playwright/test';
import { PostClient } from '../../api/clients/PostClient';

test('Get posts via client', async ({ request }) => {
   
    const postClient = new PostClient(request);

    const response = await postClient.getPosts();

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.length).toBeGreaterThan(0);
});