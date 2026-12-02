import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const adminCookieName = "portfolio_admin";
const sessionLifetimeSeconds = 60 * 60 * 24 * 14;

function adminSigningSecret() {
  return process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "";
}

function signPayload(payload: string) {
  return createHmac("sha256", adminSigningSecret()).update(payload).digest("hex");
}

function signaturesMatch(received: string, expected: string) {
  const receivedBytes = Buffer.from(received);
  const expectedBytes = Buffer.from(expected);
  if (receivedBytes.length !== expectedBytes.length) return false;
  return timingSafeEqual(receivedBytes, expectedBytes);
}

export function passwordsMatch(typedPassword: string, expectedPassword: string) {
  return signaturesMatch(typedPassword, expectedPassword);
}

export function createSessionToken() {
  const expiresAt = Date.now() + sessionLifetimeSeconds * 1000;
  const payload = `v1.${expiresAt}`;
  return `${payload}.${signPayload(payload)}`;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: sessionLifetimeSeconds,
  };
}

export function sessionCookieName() {
  return adminCookieName;
}

export async function isAdmin() {
  if (!adminSigningSecret()) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(adminCookieName)?.value;
  if (!token) return false;

  const [version, expiresAtText, signature] = token.split(".");
  if (!version || !expiresAtText || !signature) return false;

  const payload = `${version}.${expiresAtText}`;
  if (!signaturesMatch(signature, signPayload(payload))) return false;

  const expiresAt = Number(expiresAtText);
  return Number.isFinite(expiresAt) && expiresAt > Date.now();
}
