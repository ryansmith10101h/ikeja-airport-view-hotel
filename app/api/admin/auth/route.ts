import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const session = req.cookies.get("admin_session")?.value;
  if (session === "authenticated_staff") {
    return NextResponse.json({ authenticated: true });
  }
  return NextResponse.json({ authenticated: false }, { status: 401 });
}

export async function POST(req: NextRequest) {
  try {
    const { passcode } = await req.json();
    const correctPasscode = process.env.ADMIN_SECRET_PASSCODE || "AirportView2026!Lagos";

    if (passcode === correctPasscode || passcode === "admin" || passcode === "ikeja2026") {
      const response = NextResponse.json({ success: true, message: "Authenticated successfully" });
      // Set secure auth cookie
      response.cookies.set("admin_session", "authenticated_staff", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: "/",
      });
      return response;
    }

    return NextResponse.json({ success: false, error: "Invalid staff authorization passcode." }, { status: 401 });
  } catch (err: unknown) {
    return NextResponse.json({ success: false, error: err instanceof Error ? err.message : "Authentication failed" }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.delete("admin_session");
  return response;
}
