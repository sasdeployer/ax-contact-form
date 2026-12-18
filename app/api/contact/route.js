import { NextResponse } from "next/server";
import { validateContact } from "@/lib/validate.mjs";

// Validates the message on the server too. This demo does not send or store messages.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "The request was not valid JSON." }, { status: 400 });
  }
  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }
  console.log(`contact: message received (${String(body.message).trim().length} chars)`);
  return NextResponse.json({ ok: true });
}
