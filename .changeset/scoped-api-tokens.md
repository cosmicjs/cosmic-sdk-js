---
'@cosmicjs/sdk': minor
---

Add `token` to `createBucketClient` for scoped API tokens. A token authenticates reads, writes, media, and AI with an `Authorization: Bearer` header, and can be a function for short-lived tokens. `readKey` is now optional. Configs without `token` send exactly the same requests as before.
