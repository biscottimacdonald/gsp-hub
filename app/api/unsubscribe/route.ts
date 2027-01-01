import { NextResponse } from "next/server";
import { processUnsubscribeRequest } from "@/lib/unsubscribe";

function readParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

async function readUnsubscribeInput(request: Request): Promise<{
  email?: string;
  token?: string;
}> {
  const url = new URL(request.url);
  const emailFromQuery = url.searchParams.get("email") ?? undefined;
  const tokenFromQuery = url.searchParams.get("token") ?? undefined;

  if (request.method === "GET") {
    return { email: emailFromQuery, token: tokenFromQuery };
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    try {
      const body = (await request.json()) as Record<string, unknown>;
      return {
        email:
          typeof body.email === "string" ? body.email : emailFromQuery,
        token:
          typeof body.token === "string" ? body.token : tokenFromQuery,
      };
    } catch {
      return { email: emailFromQuery, token: tokenFromQuery };
    }
  }

  if (
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data")
  ) {
    try {
      const form = await request.formData();
      const email = form.get("email");
      const token = form.get("token");
      return {
        email: typeof email === "string" ? email : emailFromQuery,
        token: typeof token === "string" ? token : tokenFromQuery,
      };
    } catch {
      return { email: emailFromQuery, token: tokenFromQuery };
    }
  }

  return { email: emailFromQuery, token: tokenFromQuery };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const redirectUrl = new URL("/unsubscribe", url.origin);
  const email = url.searchParams.get("email");
  const token = url.searchParams.get("token");
  if (email) redirectUrl.searchParams.set("email", email);
  if (token) redirectUrl.searchParams.set("token", token);
  return NextResponse.redirect(redirectUrl);
}

export async function POST(request: Request) {
  const input = await readUnsubscribeInput(request);
  const result = await processUnsubscribeRequest({
    email: readParam(input.email),
    token: readParam(input.token),
  });

  // RFC 8058 one-click clients expect a blank 200/202 on success.
  if (result.ok) {
    return new NextResponse(null, { status: 200 });
  }

  return NextResponse.json(result, { status: 400 });
}
