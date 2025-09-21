"use client";
import { FormEvent } from "react";

export default function PostJobsPage() {
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title"),
      company: formData.get("company"),
      location: formData.get("location"),
      type: formData.get("type"),
      salary: formData.get("salary"),
      description: formData.get("description"),
    };

    try {
      await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "applcation/json",
        },
        body: JSON.stringify(data),
      });
      alert("Job Posted!");
      window.location.href = "/jobs";
    } catch (err) {
      console.log("Something went wrong", err);
    }
  };

  // display
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl mb-6 text-gray-900 font-bold">Post a Job</h1>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700"
          >
            Job Title
          </label>

          <input
            type="text"
            name="title"
            id="title"
            required
            className="mt-1 text-gray-900 block w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-gray-700"
          >
            Company
          </label>

          <input
            type="text"
            name="company"
            id="company"
            required
            className="mt-1 block w-full text-gray-900 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 "
          />
        </div>

        <div>
          <label
            htmlFor="location"
            className="block text-sm font-medium text-gray-700"
          >
            Location
          </label>

          <input
            type="text"
            name="location"
            id="location"
            required
            className="mt-1 block w-full border border-gray-300 text-gray-900 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label
            htmlFor="type"
            className="block text-sm font-medium text-gray-700"
          >
            Job Type
          </label>

          <select
            name="type"
            id="type"
            className="mt-1 block w-full border border-gray-300 rounded-md text-gray-900 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 "
          >
            <option value="">Select a Time</option>
            <option value="Full-Time">Full Time</option>
            <option value="Part-Time">Part Time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mt-1"
            >
              Description
            </label>

            <textarea
              name="description"
              rows={6}
              id="description"
              required
              className="mt-1 block w-full border border-gray-300 rounded-md px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="salary"
              className="block text-sm font-medium text-gray-900 mt-1"
            >
              Salary
            </label>

            <input
              name="salary"
              type="text"
              id="description"
              placeholder="eg: 80,000 - 100,0000"
              required
              className="mt-1 block w-full border border-gray-300 text-gray-900 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full flex items-center justify-center gap-3 px-4 py-2 border border-gray-300 rounded-lg text-white bg-indigo-500 hover:bg-indigo-900 transition-colors duration-200"
          >
            Post Job
          </button>
        </div>
      </form>
    </div>
  );
}
