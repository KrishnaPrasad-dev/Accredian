import { NextResponse } from "next/server";

type EnquiryPayload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as EnquiryPayload;

  if (!body.name || !body.email || !body.company || !body.message) {
    return NextResponse.json({ message: "All fields are required." }, { status: 400 });
  }

  return NextResponse.json(
    {
      message: `Thanks ${body.name}, our enterprise team will contact you at ${body.email}.`,
      data: {
        name: body.name,
        email: body.email,
        company: body.company,
        message: body.message,
      },
    },
    { status: 200 },
  );
}
