import prisma from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";
import ApplyButton from "./ApplyButton";

export default async function Job({ params }: { params: { id: string } }) {
  const jobId = (await params).id;
  const job = await prisma.job.findUnique({
    where: { id: jobId },
    include: { postedBy: true },
  });

  if (!job) {
    return notFound();
  }

  // to be continued
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="mb-4">
          <Link
            href="/jobs"
            className="font-medium text-indigo-600 hover:text-indigo-700 mb-4 inline-block"
          >
            back to jobs
          </Link>
          <h1 className="text-2xl text-gray-900 font-bold mb-2">{job.title}</h1>
          <p className="text-xl text-gray-600 mb-2">{job.company}</p>
          <div className="flex items-center gap-4 text-gray-500 mb-2">
            <span>{job.location}</span>
            <span>~</span>
            <span>{job.type}</span>

            {job.salary && (
              <>
                <span>~</span>
                <span className="text-gray-500 font-medium p-2">
                  Rs.{job.salary}
                </span>
              </>
            )}
          </div>
        </div>

        <div>
          <span className="text-gray-600 mr-4">
            Posted By {job.postedBy.name}
          </span>
          <span className="text-gray-600">~</span>
          <span className="text-gray-600 mx-2">
            {formatDistanceToNow(new Date(job.postedAt), { addSuffix: true })}
          </span>
        </div>
        <div>
          <span className="text-gray-900 font-bold block text-2xl">
            Job Description
          </span>
          <span className="text-gray-500">{job.description}</span>
        </div>

        <div className="mt-4">
          <ApplyButton jobId={job.id} />
        </div>
      </div>
    </div>
  );
}
