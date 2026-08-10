import { Resend } from "resend";
import type { BookingStatus } from "@/lib/types";

const FROM_ADDRESS = process.env.RESEND_FROM_EMAIL || "Grand Pearl Decor <onboarding@resend.dev>";

interface BookingEmailInput {
  client_name: string;
  client_email: string;
  event_date: string;
  decor_title?: string | null;
  bookingId: string;
  siteUrl: string;
}

const SUBJECTS: Partial<Record<BookingStatus, string>> = {
  approved: "Your booking with Grand Pearl Decor is confirmed",
  rejected: "Update on your Grand Pearl Decor booking request",
};

function buildEmail(status: BookingStatus, input: BookingEmailInput) {
  const packageLine = input.decor_title ? ` for <strong>${input.decor_title}</strong>` : "";

  if (status === "approved") {
    const reviewLink = `${input.siteUrl}/review/${input.bookingId}`;
    return `
      <p>Hi ${input.client_name},</p>
      <p>Great news — your booking${packageLine} on <strong>${input.event_date}</strong> has been confirmed.</p>
      <p>We'll be in touch with next steps. Once your event is complete, we'd love your feedback here:</p>
      <p><a href="${reviewLink}">${reviewLink}</a></p>
      <p>Thank you for choosing Grand Pearl Decor.</p>
    `;
  }

  return `
    <p>Hi ${input.client_name},</p>
    <p>Thank you for your interest in Grand Pearl Decor. Unfortunately, we're unable to accommodate your
    request${packageLine} on <strong>${input.event_date}</strong>.</p>
    <p>Feel free to reach out so we can help you find another date or package.</p>
  `;
}

export async function sendBookingStatusEmail(status: BookingStatus, input: BookingEmailInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const subject = SUBJECTS[status];
  if (!apiKey || !subject) return;

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: input.client_email,
      subject,
      html: buildEmail(status, input),
    });
  } catch (error) {
    console.error("Failed to send booking status email", error);
  }
}
