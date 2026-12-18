export type APIConfig = {
  apiUrl: string;
  uploadUrl: string;
};

/**
 * A scoped API token, or a function returning one. A function is called
 * before each request, so it can return short-lived tokens.
 */
export type TokenSource = string | (() => string | Promise<string>);

export type BucketConfig = {
  bucketSlug: string;
  /** Scoped API token. When set, `readKey` and `writeKey` are ignored. */
  token?: TokenSource;
  readKey?: string;
  writeKey?: string;
  previewToken?: string;
  apiVersion?: 'v3';
  apiEnvironment?: 'staging' | 'production';
  custom?: APIConfig;
};
