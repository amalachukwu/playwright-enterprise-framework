import { test, expect } from '@playwright/test';
import { PostClient } from '../../api/clients/PostClient';
import { Post } from '../../api/models/Post';

test('Get Single post', async ({ request }) => {
    const postClient = new PostClient(request);


    const response = await postClient.getPostById(1);

    expect(response.status()).toBe(200);


    const body: Post = await response.json();

    expect(body.id).toBe(1);
    expect(body.userId).toBe(1);
    expect(body.title).toBeTruthy();
    expect(body.body).toBeTruthy();
});