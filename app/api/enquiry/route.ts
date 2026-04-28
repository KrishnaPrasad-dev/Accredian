import { NextResponse } from "next/server";

type EnquiryPayload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as EnquiryPayload;

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !company || !message) {
    return NextResponse.json({ message: "All fields are required." }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ message: "Please provide a valid email address." }, { status: 400 });
  }

  if (message.length < 10) {
    return NextResponse.json(
      { message: "Please share a little more detail in your message." },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      message: `Thanks ${name}, our enterprise team will contact you at ${email}.`,
      data: {
        name,
        email,
        company,
        message,
      },
    },
    { status: 200 },
  );
}
