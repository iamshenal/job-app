"use server";
import { PrismaClient } from "@/app/generated/prisma";
import { auth } from "@/auth";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(
  request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const session = await auth();

  if (!session?.user || !session.user.id) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  try {
    const jobId = (await params).jobId;
    const job = await prisma.job.findUnique({ where: { id: jobId } });

    if (!job) {
      return new NextResponse("Job not found", { status: 404 });
    }

    const existingApplication = await prisma.application.findFirst({
      where: {
        jobId: job.id,
        userId: session.user.id,
      },
    });

    if (!existingApplication) {
      return new NextResponse("Job not found", { status: 404 });
    }

    if (existingApplication) {
      return new NextResponse("You have already applied for this job", {
        status: 400,
      });
    }

    const application = await prisma.application.create({
      data: {
        jobId: job.id,
        userId: session.user.id,
        status: "PENDING",
      },
    });

    return NextResponse.json(application);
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
    return new NextResponse("internal server error" + request, { status: 500 });
  }
}
