import { NextRequest, NextResponse } from "next/server";

const TARGET_GMAIL = "spidermanindian027@gmail.com";

interface FeedbackPayload {
  name?: string;
  email?: string;
  problemCategory?: string;
  problemDetails?: string;
  honey?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as FeedbackPayload;

    // Silently accept honeypot spam without forwarding
    if (body.honey && body.honey.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const problemCategory = (body.problemCategory ?? "").trim() || "General Feedback";
    const problemDetails =
      (body.problemDetails ?? "").trim() || "(No extra details provided)";

    if (!name || !email) {
      return NextResponse.json(
        { ok: false, error: "Name and Gmail ID are required." },
        { status: 400 }
      );
    }

    const subject = `Kinetics Website Feedback: ${problemCategory}`;

    // 1. Web3Forms (free, zero-SMTP, delivers directly to TARGET_GMAIL)
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    if (web3Key) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject,
          from_name: name,
          replyto: email,
          name,
          email,
          problem_category: problemCategory,
          message: problemDetails,
        }),
      });

      if (res.ok) {
        return NextResponse.json({ ok: true, mode: "web3forms" });
      }
    }

    // 2. Resend API (optional if RESEND_API_KEY is configured)
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Kinetics Feedback <onboarding@resend.dev>",
          to: [TARGET_GMAIL],
          reply_to: email,
          subject,
          text: `Name: ${name}\nGmail: ${email}\nProblem: ${problemCategory}\n\nDetails:\n${problemDetails}`,
        }),
      });

      if (res.ok) {
        return NextResponse.json({ ok: true, mode: "resend" });
      }
    }

    // 3. Fallback when no server mail key is configured yet: return mailto URL
    const mailBody = [
      `Name: ${name}`,
      `Gmail: ${email}`,
      `Problem: ${problemCategory}`,
      "",
      "Details:",
      problemDetails,
    ].join("\n");

    const mailtoUrl = `mailto:${TARGET_GMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(mailBody)}`;

    return NextResponse.json({ ok: true, mode: "mailto", mailtoUrl });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
