export const ADMIN_COOKIE_NAME = "bindra_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

function timingSafeEqual(a: string, b: string): boolean {
  const aBytes = encoder.encode(a);
  const bBytes = encoder.encode(b);
  const maxLen = Math.max(aBytes.length, bBytes.length);
  let diff = aBytes.length ^ bBytes.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (aBytes[i] ?? 0) ^ (bBytes[i] ?? 0);
  }
  return diff === 0;
}

function getSigningSecret(): string | null {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const pwd = process.env.ADMIN_PASSWORD?.trim();
  if (pwd) return `bindra-dental-session-v1:${pwd}`;
  return null;
}

async function signHmac(message: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD?.trim());
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!expectedPassword) return false;
  const expectedUser = (process.env.ADMIN_USERNAME?.trim() || "admin").toLowerCase();
  const userOk = timingSafeEqual(username.trim().toLowerCase(), expectedUser);
  const passOk = timingSafeEqual(password, expectedPassword);
  return userOk && passOk;
}

export async function createAdminSessionToken(username: string): Promise<string> {
  const secret = getSigningSecret();
  if (!secret) throw new Error("ADMIN_PASSWORD is not configured.");
  const payload = JSON.stringify({ u: username.trim().toLowerCase(), exp: Date.now() + SESSION_TTL_MS });
  const encodedPayload = toBase64Url(encoder.encode(payload));
  const sig = await signHmac(encodedPayload, secret);
  return `${encodedPayload}.${sig}`;
}

export async function verifyAdminSessionToken(token?: string | null): Promise<{ username: string } | null> {
  if (!token) return null;
  const secret = getSigningSecret();
  if (!secret) return null;

  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const encodedPayload = token.slice(0, dot);
  const providedSig = token.slice(dot + 1);
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = await signHmac(encodedPayload, secret);
  if (!timingSafeEqual(providedSig, expectedSig)) return null;

  const payloadBytes = fromBase64Url(encodedPayload);
  if (!payloadBytes) return null;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes)) as { u?: string; exp?: number };
    if (!parsed.u || typeof parsed.exp !== "number" || parsed.exp <= Date.now()) return null;
    return { username: parsed.u };
  } catch {
    return null;
  }
}

export function adminCookieOptions(maxAgeSeconds = Math.floor(SESSION_TTL_MS / 1000)) {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
