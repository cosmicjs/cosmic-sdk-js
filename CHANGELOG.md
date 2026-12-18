# @cosmicjs/sdk

## 2.5.0

### Minor Changes

- ee34f98: Add `token` to `createBucketClient` for scoped API tokens. A token authenticates reads, writes, media, and AI with an `Authorization: Bearer` header, and can be a function for short-lived tokens. `readKey` is now optional. Configs without `token` send exactly the same requests as before.

## 2.4.1

### Patch Changes

- ffa30a8: Add `gemini-nano-banana-3` (Nano Banana 3) to the `generateImage()` model options. It is the default image model on the API.

## 2.4.0

### Minor Changes

- 8317053: Add `format` (`png` | `svg`) and `aspect_ratio` to `generateImage()`. SVG uploads are stored as `image/svg+xml`; use `media.url` (CDN) to display them, since imgix does not serve SVG.

## 2.3.0

### Minor Changes

- 3c9615f: Add opt-in result generics to `objects`, `media`, and `objectRevisions` reads, so `find<Post>()` and `findOne<Query, Post>()` return typed results. Untyped calls are unchanged: the generics default to `any`, so existing code compiles exactly as before. Also exports `CosmicObject`, `CosmicMedia`, and the response types, and returns `TextStreamingResponse` from `generateText({ stream: true })` without needing a cast.

### Patch Changes

- 3c9615f: Publish only `dist`. The tarball previously shipped 59 files (1.4 MB unpacked) including lockfiles, internal docs, local test scripts, editor/tooling dotfiles, and a nested copy of `packages/rich-text` with its `marked` dependency. It is now 6 files (61.7 kB unpacked). Also adds an `exports` map and `sideEffects: false` for correct ESM/CJS resolution and tree-shaking.

## 2.2.0

### Minor Changes

- 4240ffc: Add optional `previewToken` on the bucket client. Object and revision reads pass it as `preview_token` so dashboard live preview can request drafts without a write key.

## 2.1.0

### Minor Changes

- 6199519: Add `blocks.find()` to fetch a bucket's Rich Text block definitions (`settings.content_blocks`). Pass the result to a rich-text renderer such as `@cosmicjs/rich-text` to expand `{{name /}}` block tokens.

## 2.0.1

### Patch Changes

- 2b619a2: Fix media upload type inference

## 2.0.0

### Major Changes

- de03d45: Replace axios and form-data with native fetch, FormData, and Blob. Zero runtime dependencies. Requires Node.js >= 18.

## 1.9.0

### Minor Changes

- 0c8cb16: Added batch operations

## 1.8.0

### Minor Changes

- d50c54e: Added support for Google Nano Banana 2

## 1.7.0

### Minor Changes

- c860ee9: Add AI text to audio feature

## 1.6.0

### Minor Changes

- 4bf69f8: Add AI video generation support with generateVideo() and extendVideo() methods using Google's Veo 3.1 models

## 1.5.6

### Patch Changes

- 7ac818a: fix: implement environment-aware media upload handling for Node.js and browser

## 1.5.6

### Patch Changes

- fix: Environment-aware media upload to resolve "e.on is not a function" error in Next.js
  - Fixes media uploads in Next.js API routes by properly detecting Node.js vs browser environments
  - Maintains full backwards compatibility with existing `{ buffer, originalname }` format
  - Adds support for direct Buffer uploads with optional `filename` and `contentType` parameters
  - Improved type safety with proper TypeScript definitions for media upload formats
  - See `docs/MEDIA_UPLOAD_FIX.md` for detailed implementation notes and migration examples

## 1.5.5

### Patch Changes

- 6c749a2: fix: browser fix for EventEmitter

## 1.5.2

### Patch Changes

- 874ccd9: fix: type issue for streaming response

## 1.5.1

### Patch Changes

- 4055f2d: edit: readme update

## 1.5.0

### Minor Changes

- fc44e2a: feat: Add real-time text streaming support for AI text generation

## 1.4.0

### Minor Changes

- 245eabc: Adds AI methods: generateText and generateImage

## 1.3.2

### Patch Changes

- d3e34f2: Add find and findOne object revision methods

## 1.3.1

### Patch Changes

- f8e940a: Added typescript type for add revision method

## 1.3.0

### Minor Changes

- ad65234: add insert objectRevision method

## 1.2.0

### Minor Changes

- 0042953: Adds: props graph syntax to Objects fetching, media data fetching option

## 1.0.11

### Patch Changes

- 3e1bb28: edit readme to use bun

## 1.0.10

### Patch Changes

- 41cc4d9: Add support for more characters in query

## 1.0.9

### Patch Changes

- FIX: Includes type fixes and promise logic updates for catching errors correctly

## 1.0.8

### Patch Changes

- 70d40fa: Added contributing section in Readme

## 1.0.7

### Patch Changes

- 914eb19: Edit Readme links

## 1.0.6

### Patch Changes

- e90ba95: fix pnpm typo in readme

## 1.0.5

### Patch Changes

- ebddb45: remove $set from readme example

## 1.0.4

### Patch Changes

- 2aea85b: update readme to include concise format for updateOne and deleteOne

## 1.0.3

### Patch Changes

- b5af5d8: Added validation for writeKey on package level.

## 1.0.2

### Patch Changes

- 66f489d: edit readme copy and link to dashboard

## 1.0.1

### Patch Changes

- 738a079: edit readme
- 4ddcab6: edit cms abbrevation

## 1.0.0

### Major Changes

- d381040: Added ESM support.
  Supports chain methods for media and objects.
