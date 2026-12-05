import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const consultationRequestSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z.string().trim().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(5, "Please share a few details about how we can help.")
    .max(4000),
  // Honeypot field: real users never fill this in.
  website: z.string().optional().default(""),
});

export type ConsultationRequestInput = z.input<typeof consultationRequestSchema>;

export type ConsultationRequestResult =
  | { ok: true }
  | { ok: false; error: string };

export const submitConsultationRequest = createServerFn({ method: "POST" })
  .inputValidator((input: ConsultationRequestInput) =>
    consultationRequestSchema.parse(input),
  )
  .handler(async ({ data }): Promise<ConsultationRequestResult> => {
    // Silently accept honeypot bot submissions without logging or emailing.
    if (data.website && data.website.trim().length > 0) {
      return { ok: true };
    }

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    const webhookSecret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;

    if (!webhookUrl) {
      console.error("Missing GOOGLE_SHEETS_WEBHOOK_URL environment variable.");
      return {
        ok: false,
        error:
          "Online booking is temporarily unavailable. Please email drritu4179@gmail.com or call +91 95 0108 5298.",
      };
    }

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          secret: webhookSecret ?? "",
          name: data.name,
          email: data.email,
          phone: data.phone ?? "",
          message: data.message,
        }),
        redirect: "follow",
      });

      if (!response.ok) {
        console.error(
          "Google Sheets webhook returned non-OK status:",
          response.status,
          await response.text().catch(() => ""),
        );
        return {
          ok: false,
          error:
            "We couldn't submit your request right now. Please try again or reach us directly by phone or email.",
        };
      }

      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("application/json")) {
        const result = (await response.json()) as { ok?: boolean; error?: string };
        if (result.ok === false) {
          console.error("Google Sheets webhook rejected request:", result.error);
          return {
            ok: false,
            error:
              "We couldn't submit your request right now. Please try again or reach us directly by phone or email.",
          };
        }
      }

      return { ok: true };
    } catch (error) {
      console.error("Failed to send consultation request to Google Sheets webhook:", error);
      return {
        ok: false,
        error:
          "Network error while sending your request. Please try again or contact us directly.",
      };
    }
  });
