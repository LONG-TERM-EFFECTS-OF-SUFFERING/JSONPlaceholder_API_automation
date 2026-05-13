# JSONPlaceholder API automation

TypeScript + Playwright Test API automation framework for the public JSONPlaceholder API.

## API Under Test

- Base URL: `https://jsonplaceholder.typicode.com`
- Endpoints used:
    - `GET /posts`.

    - `GET /posts/1`.

    - `POST /posts`.

    - `PUT /posts/1`.

## Why JSONPlaceholder was selected

JSONPlaceholder is public, stable, free, requires no authentication, returns JSON, and supports the GET, POST, and PUT methods required for this homework. It is designed for API prototyping and testing practice, so it is safe for beginner automation work.

> JSONPlaceholder fakes write operations. `POST` and `PUT` return successful responses, but changes are not saved on the server. These tests validate the immediate API response only and do not assert persistence.

## Framework Structure

```text
.
├── docs/
│   ├── framework-layers-and-ai-usage.docx
│   └── framework-layers-and-ai-usage.md
├── scripts/
│   └── generate-docs.js
├── src/
│   ├── clients/
│   │   └── JsonPlaceholderClient.ts
│   ├── config/
│   │   └── environment.ts
│   ├── data/
│   │   └── postPayloads.ts
│   ├── services/
│   │   └── PostService.ts
│   ├── types/
│   │   └── post.ts
│   └── utils/
│       ├── assertions.ts
│       └── logger.ts
├── tests/
│   └── api/
│       └── posts.spec.ts
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

Layer summary:

- Test layer: `tests/api` contains the 9 API scenarios and assertions.

- Service layer: `src/services` contains business-friendly API methods.

- API Client layer: `src/clients` centralizes Playwright `APIRequestContext` HTTP calls.

- Data layer: `src/data` stores reusable payload builders.

- Utils layer: `src/utils` stores common assertions and optional logging.

- Config layer: `src/config` and `playwright.config.ts` store base URL and default headers.

## Setup commands

```bash
npm install
npm run docs
```

## Test execution commands

```bash
npm test
```

> This project uses Playwright API testing, not browser UI automation, so headed mode (`npm run test:headed`) does not open a useful browser page for these tests.

## Report generation command

After running tests, open the Playwright HTML report:

```bash
npm run report
```

## Debugging from the terminal

If tests fail, try:

```bash
DEBUG_API=true npm test
npm run report
```

Common issues:

- Network/DNS failure: confirm that `https://jsonplaceholder.typicode.com` is reachable.

- Unexpected status code: rerun the specific test with `npx playwright test tests/api/posts.spec.ts -g "test name"`.

- Report not opening in a remote terminal: inspect `playwright-report/index.html` manually or download the report folder.

## AI usage

AI assistance was documented in `docs/framework-layers-and-ai-usage.md`.
