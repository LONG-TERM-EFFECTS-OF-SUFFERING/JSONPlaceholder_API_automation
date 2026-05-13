import { expect, test, type APIRequestContext } from '@playwright/test';
import { JsonPlaceholderClient } from '../../src/clients/JsonPlaceholderClient';
import {
  buildSpecialCharacterPostPayload,
  buildUpdatedPostPayload,
  buildValidPostPayload
} from '../../src/data/postPayloads';
import { PostService } from '../../src/services/PostService';
import {
  expectHeaderIncludes,
  expectJsonStatus,
  expectObjectHasKeys,
  expectPostPayloadEcho,
  expectPostSchema
} from '../../src/utils/assertions';
import { logApiStep } from '../../src/utils/logger';
import type { Post } from '../../src/types/post';

function postService(request: APIRequestContext): PostService {
  return new PostService(new JsonPlaceholderClient(request));
}

test.describe('JSONPlaceholder /posts API', () => {
  test('GET /posts/1 returns status 200 and expected post fields', async ({ request }) => {
    // POISED: Output
    test.info().annotations.push({ type: 'POISED', description: 'Output' });
    logApiStep('Requesting a known post by id.');

    const response = await postService(request).getPostById(1);
    await expectJsonStatus(response, 200);

    const body = await response.json();
    expectPostSchema(body);
    expect(body.id).toBe(1);
    expect(body.userId).toBe(1);
    expect(body.title.length).toBeGreaterThan(0);
    expect(body.body.length).toBeGreaterThan(0);
  });

  test('GET /posts?userId=1 validates query parameter filtering', async ({ request }) => {
    // POISED: Parameters
    test.info().annotations.push({ type: 'POISED', description: 'Parameters' });
    logApiStep('Requesting posts filtered by userId query parameter.');

    const response = await postService(request).getPostsByUserId(1);
    await expectJsonStatus(response, 200);

    const body = (await response.json()) as Post[];
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);

    for (const post of body) {
      expectPostSchema(post);
      expect(post.userId).toBe(1);
    }
  });

  test('GET /posts/999999 validates error behavior for a non-existing resource', async ({ request }) => {
    // POISED: Errors
    test.info().annotations.push({ type: 'POISED', description: 'Errors' });
    logApiStep('Requesting a post id that should not exist.');

    const response = await postService(request).getPostById(999999);
    await expectJsonStatus(response, 404);

    const body = await response.json();
    expect(body).toEqual({});
  });

  test('POST /posts with a valid payload returns created resource data', async ({ request }) => {
    // POISED: Data
    test.info().annotations.push({ type: 'POISED', description: 'Data' });
    const payload = buildValidPostPayload();

    const response = await postService(request).createPost(payload);
    await expectJsonStatus(response, 201);

    const body = await response.json();
    expectPostSchema(body);
    expectPostPayloadEcho(body, payload);
    expect(body.id).toBeGreaterThan(0);
  });

  test('POST /posts validates JSON content type and response structure', async ({ request }) => {
    // POISED: Interoperability
    test.info().annotations.push({ type: 'POISED', description: 'Interoperability' });
    const payload = buildValidPostPayload({
      userId: 3,
      title: 'Content type contract check'
    });

    const response = await postService(request).createPost(payload);
    await expectJsonStatus(response, 201);
    expectHeaderIncludes(response.headers(), 'content-type', 'application/json');

    const body = await response.json();
    expectPostSchema(body);
    expectObjectHasKeys(body, ['body', 'id', 'title', 'userId']);
  });

  test('POST /posts with special characters in title/body validates data handling', async ({ request }) => {
    // POISED: Security
    test.info().annotations.push({ type: 'POISED', description: 'Security' });
    const payload = buildSpecialCharacterPostPayload();

    const response = await postService(request).createPost(payload);
    await expectJsonStatus(response, 201);

    const body = await response.json();
    expectPostSchema(body);
    expectPostPayloadEcho(body, payload);
  });

  test('PUT /posts/1 with a valid full payload returns updated data', async ({ request }) => {
    // POISED: Output
    test.info().annotations.push({ type: 'POISED', description: 'Output' });
    const payload = buildUpdatedPostPayload();

    const response = await postService(request).updatePost(1, payload);
    await expectJsonStatus(response, 200);

    const body = await response.json();
    expectPostSchema(body);
    expectPostPayloadEcho(body, payload);
    expect(body.id).toBe(1);
  });

  test('PUT /posts/1 validates the response keeps the correct id from the URL', async ({ request }) => {
    // POISED: Parameters
    test.info().annotations.push({ type: 'POISED', description: 'Parameters' });
    const payload = buildUpdatedPostPayload({
      userId: 4,
      title: 'URL id should win'
    });

    const response = await postService(request).updatePost(1, payload);
    await expectJsonStatus(response, 200);

    const body = await response.json();
    expectPostSchema(body);
    expect(body.id).toBe(1);
    expectPostPayloadEcho(body, payload);
  });

  test('PUT /posts/1 validates response headers and JSON schema', async ({ request }) => {
    // POISED: Interoperability
    test.info().annotations.push({ type: 'POISED', description: 'Interoperability' });
    const payload = buildUpdatedPostPayload({
      body: 'Schema and response header validation for a full PUT request.'
    });

    const response = await postService(request).updatePost(1, payload);
    await expectJsonStatus(response, 200);
    expectHeaderIncludes(response.headers(), 'content-type', 'application/json');

    const body = await response.json();
    expectPostSchema(body);
    expectObjectHasKeys(body, ['body', 'id', 'title', 'userId']);
  });
});
