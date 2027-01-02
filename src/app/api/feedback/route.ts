import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const TARGET_GMAIL = "spidermanindian027@gmail.com";

interface FeedbackPayload {
  name?: string;
  email?: string;
  problemCategory?: string;
  problemDetails?: string;
  website?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as FeedbackPayload;

    // Silently accept honeypot spam without sending email
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const problemCategory =
      typeof body.problemCategory === "string"
        ? body.problemCategory.trim()
        : "";
    const problemDetails =
      typeof body.problemDetails === "string"
        ? body.problemDetails.trim()
        : "";

    if (!name || name.length > 100) {
      return NextResponse.json(
        { error: "Please enter a valid name (1–100 characters)." },
        { status: 400 }
      );
    }

    if (
      !email ||
      email.length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!problemCategory) {
      return NextResponse.json(
        { error: "Please select the problem category." },
        { status: 400 }
      );
    }

    if (problemDetails.length < 5 || problemDetails.length > 2000) {
      return NextResponse.json(
        {
          error:
            "Please describe your problem (5–2000 characters).",
        },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER?.trim() || TARGET_GMAIL;
    const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

    if (!gmailPass) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    const subject = `[Kinetics Feedback] ${problemCategory} — ${name}`;
    const text = [
      `Name: ${name}`,
      `Gmail ID: ${email}`,
      `Problem Category: ${problemCategory}`,
      "",
      "Problem Details:",
      problemDetails,
    ].join("\n");

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; color: #111111;">
        <h2 style="margin: 0 0 16px; border-bottom: 2px solid #111111; padding-bottom: 8px;">
          Kinetics Website Feedback
        </h2>
        <table style="width: 100%; border-collapse: collapse; border: 1px solid #111111;">
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #111111; font-weight: bold; width: 160px; background: #f4f4f2;">Name</td>
            <td style="padding: 10px 12px; border: 1px solid #111111;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #111111; font-weight: bold; background: #f4f4f2;">Gmail ID</td>
            <td style="padding: 10px 12px; border: 1px solid #111111;">${escapeHtml(email)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #111111; font-weight: bold; background: #f4f4f2;">Problem Category</td>
            <td style="padding: 10px 12px; border: 1px solid #111111;">${escapeHtml(problemCategory)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border: 1px solid #111111; font-weight: bold; vertical-align: top; background: #f4f4f2;">Problem Details</td>
            <td style="padding: 10px 12px; border: 1px solid #111111; white-space: pre-wrap;">${escapeHtml(problemDetails)}</td>
          </tr>
        </table>
      </div>
    `;

    await transporter.sendMail({
      from: `Kinetics Feedback <${gmailUser}>`,
      to: TARGET_GMAIL,
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Gmail SMTP send error:", err);
    return NextResponse.json(
      { error: "Could not send message right now. Please try again." },
      { status: 500 }
    );
  }
}
