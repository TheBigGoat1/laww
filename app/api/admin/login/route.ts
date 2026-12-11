import { cookies } from "next/headers";
import { COOKIE, checkPassword, sessionToken } from "@/lib/admin";

export async function POST(req: Request) {
  const form = await req.formData();
  const password = String(form.get("password") ?? "");
  if (!checkPassword(password)) {
    return Response.redirect(new URL("/admin?error=1", req.url), 303);
  }
  const jar = await cookies();
  jar.set(COOKIE, sessionToken() as string, { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 8 });
  return Response.redirect(new URL("/admin", req.url), 303);
}
