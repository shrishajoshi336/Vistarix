import crypto from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET ?? "";
  const supplied = request.headers.get("x-revalidate-secret") ?? "";

  if (!expected || !supplied || !safeCompare(supplied, expected)) {
    return NextResponse.json(
      { error: { code: "UNAUTHORIZED", message: "Invalid revalidation secret." } },
      { status: 401 }
    );
  }

  let tags: string[] = [];
  let paths: string[] = [];

  try {
    const body = (await request.json()) as { tags?: unknown; paths?: unknown };
    if (Array.isArray(body.tags)) {
      tags = body.tags.filter((item): item is string => typeof item === "string");
    }
    if (Array.isArray(body.paths)) {
      paths = body.paths.filter((item): item is string => typeof item === "string");
    }
  } catch {
    return NextResponse.json(
      { error: { code: "INVALID_JSON", message: "Expected JSON body." } },
      { status: 400 }
    );
  }

  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }
  for (const path of paths) {
    revalidatePath(path);
  }
  if (tags.includes("documents")) {
    revalidatePath("/", "layout");
  }

  return NextResponse.json({ revalidated: true, tags, paths });
}
