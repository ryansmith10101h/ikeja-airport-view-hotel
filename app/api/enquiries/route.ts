import { NextRequest, NextResponse } from "next/server";
import { createEnquiry, getEnquiries } from "@/lib/data/store";

export async function GET() {
  try {
    const enquiries = await getEnquiries();
    return NextResponse.json({ success: true, enquiries });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: err instanceof Error ? err.message : "Failed to fetch enquiries" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message, serviceType } = body;

    if (!name || !email || !phone || !message) {
      return NextResponse.json({ success: false, error: "Please fill all required fields" }, { status: 400 });
    }

    const enquiry = await createEnquiry({
      name,
      email,
      phone,
      subject: subject || "General Enquiry",
      message,
      serviceType: serviceType || "general",
    });

    return NextResponse.json({ success: true, enquiry });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: err instanceof Error ? err.message : "Failed to submit enquiry" }, { status: 500 });
  }
}
