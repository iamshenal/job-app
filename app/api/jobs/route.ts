"use server";
import { PrismaClient } from "@/app/generated/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user || !session.user.id) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  try {
    const data = await request.json();

    const job = await prisma.job.create({
      data: {
        ...data,
        postedById: session.user.id,
      },
    });

    return NextResponse.json(job);
  } catch (err) {
    console.log("Error:", err);
    return new NextResponse("internal server error", { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const jobs = await prisma.job.findMany({
      orderBy: {
        postedAt: "desc",
      },
    });

    return NextResponse.json(jobs);
  } catch (err) {
    console.log("Error:", err);
    return new NextResponse("internal server error", { status: 500 });
  }
}
