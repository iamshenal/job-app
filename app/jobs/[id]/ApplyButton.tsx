"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ApplyButton = ({ jobId }: { jobId: string }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [applicationStatus, setApplicationStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleApply = async () => {
    if (!session) {
      router.push("/api/auth/signin");
      return;
    }

    setErrorMessage("");
    setApplicationStatus("idle");

    try {
      const response = await fetch(`/api/jobs/${jobId}/apply`, {
        method: "POST",
      });

      setApplicationStatus("success");
    } catch (err) {
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("Failed to apply for the job");
      }

      setApplicationStatus("error");
    }
  };

  if (status === "loading") {
    return <button disabled>Loading...</button>;
  }

  if (applicationStatus === "success") {
    return (
      <div>
        <p className="text-green-600 ">Application submitted successfully!</p>
        <Link href={"/jobs/dashboard"} className="text-indigo-600">
          View your applications
        </Link>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handleApply}
        className="p-2 bg-indigo-500 rounded-lg w-1/5 text-center"
      >
        Apply
      </button>

      {applicationStatus === "error" && (
        <p className="text-red-600 mb-2 font-medium">{errorMessage}</p>
      )}
    </>
  );
};

export default ApplyButton;
