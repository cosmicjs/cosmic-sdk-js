import { BucketConfig } from '../types/config.types';

export type AuthHeaders = Record<string, string>;

const warned = new Set<string>();
const warnOnce = (key: string, message: string) => {
  if (warned.has(key)) return;
  warned.add(key);
  // eslint-disable-next-line no-console
  console.warn(message);
};

const isBrowser =
  // eslint-disable-next-line no-undef
  typeof window !== 'undefined' && typeof document !== 'undefined';

export function checkTokenConfig(config: BucketConfig) {
  if (!config.token) return;
  if (config.readKey || config.writeKey) {
    warnOnce(
      'token-and-keys',
      '[Cosmic SDK] Both `token` and Bucket keys were provided. The token is used and `readKey` / `writeKey` are ignored.'
    );
  }
  if (isBrowser) {
    warnOnce(
      'token-in-browser',
      '[Cosmic SDK] A token is being used in the browser, where anyone can read it. Call Cosmic from your server, or mint a short-lived token on the server with POST /v3/tokens/exchange.'
    );
  }
}

async function resolveToken(config: BucketConfig) {
  const token =
    typeof config.token === 'function' ? await config.token() : config.token;
  if (!token || !token.trim()) {
    throw new Error(`'token' should resolve to a valid string`);
  }
  return token.trim();
}

/**
 * `read_key=<key>` for URLs, or an empty string when a token authenticates the
 * request instead. Endpoints append further params with `&`, which is valid
 * after an empty query.
 */
export function readKeyParam(config: BucketConfig) {
  if (config.token) return '';
  return `read_key=${config.readKey}`;
}

export async function readHeaders(config: BucketConfig): Promise<AuthHeaders> {
  if (!config.token) return {};
  return { Authorization: `Bearer ${await resolveToken(config)}` };
}

export async function writeHeaders(config: BucketConfig): Promise<AuthHeaders> {
  if (config.token) {
    return { Authorization: `Bearer ${await resolveToken(config)}` };
  }
  if (config.writeKey && config.writeKey.trim()) {
    return { Authorization: `Bearer ${config.writeKey}` };
  }
  throw new Error(`'writeKey' should be a valid string`);
}

/** Like writeHeaders, but sends no Authorization header when nothing is set. */
export async function optionalWriteHeaders(
  config: BucketConfig
): Promise<AuthHeaders> {
  if (config.token) {
    return { Authorization: `Bearer ${await resolveToken(config)}` };
  }
  return config.writeKey ? { Authorization: `Bearer ${config.writeKey}` } : {};
}
