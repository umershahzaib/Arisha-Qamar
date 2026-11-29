import { NextResponse } from "next/server";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = asTrimmedString(payload.name);
  const email = asTrimmedString(payload.email);
  const subject = asTrimmedString(payload.subject);
  const message = asTrimmedString(payload.message);
  const honeypot = asTrimmedString(payload.website);

  // Silently accept likely spam submissions.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 120) {
    errors.name = "Please provide a valid name.";
  }
  if (!emailPattern.test(email) || email.length > 200) {
    errors.email = "Please provide a valid email address.";
  }
  if (subject.length < 1 || subject.length > 200) {
    errors.subject = "Please provide a subject.";
  }
  if (message.length < 10 || message.length > 5000) {
    errors.message = "Please provide a message between 10 and 5000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Please check the form fields.", errors },
      { status: 422 },
    );
  }

  const submission = { name, email, subject, message, submittedAt: new Date().toISOString() };

  try {
    // Optional delivery integrations. Configure either one in .env.local.
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    const resendKey = process.env.RESEND_API_KEY;
    const resendTo = process.env.CONTACT_TO_EMAIL;

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });

      if (!response.ok) {
        return NextResponse.json(
          { ok: false, message: "Message delivery failed." },
          { status: 502 },
        );
      }
    } else if (resendKey && resendTo) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
          to: [resendTo],
          reply_to: email,
          subject: `Portfolio enquiry — ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          { ok: false, message: "Message delivery failed." },
          { status: 502 },
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Message delivery failed." },
      { status: 500 },
    );
  }
}
