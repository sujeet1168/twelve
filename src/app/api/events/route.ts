import { NextResponse } from "next/server";
import {
  STOREFRONT_EVENT_NAMES,
  type StorefrontEventName,
  type StorefrontEventPayload,
} from "@/lib/analytics";

const ALLOWED_EVENTS = new Set<string>(STOREFRONT_EVENT_NAMES);

function isValidEventPayload(raw: unknown): raw is StorefrontEventPayload {
  if (!raw || typeof raw !== "object") return false;
  const candidate = raw as Record<string, unknown>;
  if (typeof candidate.event !== "string" || !ALLOWED_EVENTS.has(candidate.event)) {
    return false;
  }
  if (
    candidate.perfumeId !== undefined &&
    (typeof candidate.perfumeId !== "number" || !Number.isInteger(candidate.perfumeId))
  ) {
    return false;
  }
  if (
    candidate.volume !== undefined &&
    candidate.volume !== "10" &&
    candidate.volume !== "50"
  ) {
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  if (!isValidEventPayload(body)) {
    return NextResponse.json({ error: "Invalid storefront event" }, { status: 400 });
  }

  const eventName: StorefrontEventName = body.event;

  if (process.env.NODE_ENV !== "test") {
    console.info(
      JSON.stringify({
        type: "twel:ve.analytics",
        event: eventName,
        perfumeId: body.perfumeId,
        volume: body.volume,
        family: body.family,
        noteStage: body.noteStage,
        source: body.source,
        hasCustomMonogram: body.hasCustomMonogram,
      }),
    );
  }

  return NextResponse.json({ ok: true, event: eventName }, { status: 202 });
}
