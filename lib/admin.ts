import { createHash } from "crypto";

export const COOKIE = "admin_session_v2";

// The session token is derived from the admin password, so the password itself is never stored in a cookie.
export function sessionToken(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return null;
  return createHash("sha256").update(`admin-v1:${pw}`).digest("hex");
}

export function checkPassword(input: string): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  return Boolean(pw) && input === pw;
}

import { cookies } from "next/headers";

// True only when the request carries the current admin session cookie.
export async function isAuthorised(): Promise<boolean> {
  const token = sessionToken();
  const jar = await cookies();
  return Boolean(token) && jar.get(COOKIE)?.value === token;
}
