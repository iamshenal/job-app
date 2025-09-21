"use client";
const Home = () => {
  return (
    <div className="bg-white text-gray-900">
      {/* hero Section */}
      <section className="bg-white">
        <div className="max-w-screen mx-auto px-6 py-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold ">
            Find Your Dream Job,
            <span className="text-indigo-600"> Faster</span>
          </h2>
          <p className="mt-6 text-lg text-gray-700">
            Discover curated job listings, apply with ease, and land your
            perfect opportunity.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#signup"
              className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-500 transition"
            >
              Get Started
            </a>
            <a
              href="#features"
              className="px-6 py-3 border border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* features  */}
      <section id="features" className="bg-indigo-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center text-indigo-600">
            Why Kickshift?
          </h3>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-indigo-600 mb-2">
                Curated Jobs
              </h4>
              <p>
                Only relevant jobs are shown based on your profile and
                preferences.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-indigo-600 mb-2">
                Easy Applications
              </h4>
              <p>Apply in one click with saved resumes and cover letters.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold text-indigo-600 mb-2">
                Personal Dashboard
              </h4>
              <p>
                Track your applications, interviews, and job offers all in one
                place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="signup" className="bg-white py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-indigo-600">
            Ready to take the next step?
          </h3>
          <p className="mt-4 text-gray-700">
            Create your profile and start applying today!
          </p>
          <a
            href="/auth/signin/"
            className="mt-6 inline-block px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-500 transition"
          >
            Sign Up Now
          </a>
        </div>
      </section>

      <footer className="bg-indigo-600 text-white py-6 text-center">
        &copy; 2025 Kickshift. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
