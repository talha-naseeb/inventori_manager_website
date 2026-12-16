import { NextResponse } from "next/server";
import { validateTrialPayload } from "@/lib/trialValidation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, errors: { form: "Request body must be JSON." } }, { status: 400 });
  }

  const result = validateTrialPayload(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const reference = `IM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const record = { reference, receivedAt: new Date().toISOString(), ...result.data };

  const webhook = process.env.TRIAL_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
    } catch (error) {
      console.error("[trial] webhook forward failed", error);
    }
  } else {
    console.info("[trial] early-access request", { reference, mode: record.businessMode, country: record.country });
  }

  return NextResponse.json({ ok: true, reference }, { status: 201 });
}
