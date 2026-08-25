import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validators";
import { createApiResponse, createApiError } from "@/lib/api-helpers";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validatedData = contactSchema.parse(body);

    const enquiry = await prisma.contactEnquiry.create({
      data: validatedData,
    });

    // Try to send email notification (don't fail if email fails)
    try {
      // await sendEmail(enquiry);
    } catch (e) {
      console.error("Email failed to send", e);
    }

    return createApiResponse({ success: true, message: "Thank you for contacting us" }, 201);
  } catch (error) {
    return createApiError(error);
  }
}
