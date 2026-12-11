import { cookies } from "next/headers";
import { COOKIE } from "@/lib/admin";

export async function POST(req: Request) {
  const jar = await cookies();
  jar.delete({ name: COOKIE, path: "/" });
  return Response.redirect(new URL("/admin", req.url), 303);
}
