import type { PostPayload } from '../types/post';

export function buildValidPostPayload(overrides: Partial<PostPayload> = {}): PostPayload {
  return {
    userId: 1,
    title: 'QA automation homework post',
    body: 'This payload is used to validate JSONPlaceholder POST behavior.',
    ...overrides
  };
}

export function buildSpecialCharacterPostPayload(): PostPayload {
  return buildValidPostPayload({
    userId: 2,
    title: 'Security data <script>alert("qa")</script> & symbols !@#$%^&*()',
    body: 'Line 1\nLine 2 with "quotes", braces {}, brackets [], slash /, and SQL text: \' OR \'1\'=\'1'
  });
}

export function buildUpdatedPostPayload(overrides: Partial<PostPayload> = {}): PostPayload {
  return {
    userId: 1,
    title: 'Updated QA automation homework post',
    body: 'This full payload is used to validate JSONPlaceholder PUT behavior.',
    ...overrides
  };
}
