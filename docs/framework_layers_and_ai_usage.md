# Framework layers and AI usage

## Framework Layers

### Test

Location: tests/api

The test layer contains the API test scenarios, POISED category metadata, status code checks, response body assertions and header/schema validations. It should stay readable for QA reviewers and should describe business behavior instead of low-level HTTP mechanics.

### Service

Location: src/services

The service layer exposes business-friendly API actions such as getPostById, getPostsByUserId, createPost and updatePost. Tests call these methods instead of manually building endpoint paths everywhere. This reduces duplication and makes tests easier to read.

### API client

Location: src/clients

The API client layer centralizes HTTP request behavior using Playwright's APIRequestContext. It keeps common request handling, headers and request methods in one place, so future changes to HTTP behavior do not require editing every test.

### Data

Location: src/data

The data layer stores reusable payload builders for valid posts, updated posts and special-character test data. Builders keep tests clear and make it easy to create focused data variations without duplicating entire JSON payloads.

### Utils

Location: src/utils

The utils layer stores common assertions and optional logging helpers. Shared assertions keep schema, header and response validation consistent across the suite. Logging can be enabled from the terminal with `DEBUG_API=true` when troubleshooting.

### Config

Location: src/config and playwright.config.ts

The config layer stores environment settings such as the base URL and default headers. The base URL can be overridden with API_BASE_URL, which makes the framework easier to reuse against another compatible environment.

## POISED heuristic coverage

- Parameters: query parameter filtering and URL id behavior.

- Output: successful GET and PUT response body validation.

- Interoperability: JSON content-type, response headers and schema checks.

- Security: special-character payload handling.

- Errors: non-existing resource returns 404 with an empty object body.

- Data: reusable payloads and POST response echo validation.

## AI Usage

AI was used as an implementation assistant for this homework framework. It helped select JSONPlaceholder based on the provided requirement, design the framework layers, create beginner-readable TypeScript Playwright API tests, generate reusable payload builders and.
