import React, { useState,useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const jobList = [
  {
    id: 1,
    title: "Frontend Developer",
    description:
      "Craft stunning, high-performance web experiences using React, TypeScript, and Tailwind. Collaborate with design teams to build pixel-perfect UIs loved by millions.",
    location: "Bangalore, India",
    image:
      "https://images.unsplash.com/photo-1581276879432-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "Backend Engineer",
    description:
      "Develop resilient backend systems and APIs using Java Spring Boot and Node.js. Focus on scalability, cloud deployment, and performance optimization.",
    location: "Hyderabad, India",
    image:
      "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "AI Engineer",
    description:
      "Leverage LLMs and AI frameworks to deliver cutting-edge intelligent products like chatbots, recommendation systems, and predictive platforms.",
    location: "Remote",
    image:
      "https://images.unsplash.com/photo-1636953056323-9f57b1f286af?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Cloud Engineer",
    description:
      "Build and maintain robust cloud infrastructure on AWS, GCP, or Azure. Automate deployments, monitor usage, and ensure maximum uptime.",
    location: "Pune, India",
    image:
      "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    title: "Product Manager",
    description:
      "Drive the roadmap, collaborate cross-functionally, and lead teams to build products that scale globally with measurable impact.",
    location: "Bangalore, India",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
  },
];

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
  window.scrollTo(0, 0);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target as HTMLFormElement;
    const name = (form.querySelector('input[name="name"]') as HTMLInputElement).value;
    const email = (form.querySelector('input[name="email"]') as HTMLInputElement).value;
    const resumeInput = form.querySelector('input[name="resume"]') as HTMLInputElement;

    const resume = resumeInput?.files?.[0];

    if (!resume) {
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("jobTitle", selectedJob || "General Application");
    formData.append("resume", resume);

    try {
      const response = await fetch("http://localhost:9090/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setSubmitted(true);
        setFileName("");
      } else {
        console.error("Failed to submit application:", response.status);
      }
    } catch (error) {
      console.error("Error submitting application:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white">
      <Header/>
      <main className="flex-grow px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            Build the Future With Us 🚀
          </h1>
          <p className="text-gray-400 mt-4 text-lg max-w-2xl mx-auto">
            Join our team of creators, engineers, and innovators building the next generation of technology.
          </p>
        </motion.div>

        {/* Job Cards */}
        {!selectedJob && !submitted && (
          <motion.div
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {jobList.map((job) => (
              <motion.div
                key={job.id}
                whileHover={{ scale: 1.04 }}
                className="flex flex-col justify-between h-[420px] rounded-2xl overflow-hidden border border-gray-700 bg-[#1e293b]/80 hover:border-blue-500 transition-all duration-300 shadow-xl"
              >
                <div>
                  <img src={job.image} alt={job.title} className="h-40 w-full object-cover" />
                  <CardContent className="p-6">
                    <h2 className="text-xl font-semibold text-blue-400">{job.title}</h2>
                    <p className="text-gray-400 mt-2 text-sm leading-relaxed line-clamp-4">
                      {job.description}
                    </p>
                    <p className="text-gray-500 mt-3 text-xs">📍 {job.location}</p>
                  </CardContent>
                </div>
                <div className="p-4 pt-0">
                  <Button
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:opacity-90"
                    onClick={() => setSelectedJob(job.title)}
                  >
                    Apply
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Application Form */}
        {selectedJob && !submitted && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-lg mx-auto bg-[#1e293b]/90 border border-gray-700 rounded-2xl p-8 mt-10 shadow-2xl"
          >
            <h2 className="text-2xl font-bold text-blue-400 text-center mb-4">
              Apply for {selectedJob}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                required
                className="w-full p-3 rounded-lg bg-[#0f172a] border border-gray-600 focus:border-blue-500 outline-none"
              />
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="w-full p-3 rounded-lg bg-[#0f172a] border border-gray-600 focus:border-blue-500 outline-none"
              />

              <div className="flex items-center gap-3 flex-wrap">
                <input
                  type="file"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  required
                  onChange={handleFileChange}
                  className="hidden"
                  id="resumeUpload"
                />
                <label
                  htmlFor="resumeUpload"
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg cursor-pointer hover:opacity-90"
                >
                  Upload Resume
                </label>
                {fileName && <span className="text-gray-400 text-sm truncate max-w-[200px]">{fileName}</span>}
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:opacity-90"
              >
                {loading ? "Submitting..." : "Submit Application"}
              </Button>
              <Button
                variant="ghost"
                className="w-full text-gray-400 hover:text-white mt-2"
                onClick={() => setSelectedJob(null)}
              >
                Cancel
              </Button>
            </form>
          </motion.div>
        )}

        {/* Success Message */}
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-10 max-w-xl mx-auto bg-gradient-to-br from-green-400/10 to-green-800/20 border border-green-500/30 rounded-2xl p-8 text-center shadow-2xl"
          >
            <h3 className="text-green-400 text-2xl font-semibold mb-2">
              🎉 Application Submitted Successfully!
            </h3>
            <p className="text-gray-300">
              Thank you for applying! A confirmation email has been sent to your inbox.
            </p>
            <p className="text-gray-400 text-sm mt-3">
              Our recruitment team will review your profile and reach out if there’s a match.
            </p>
            <Button
              className="mt-6 bg-gradient-to-r from-blue-500 to-purple-500"
              onClick={() => {
                setSubmitted(false);
                setSelectedJob(null);
                setFileName("");
              }}
            >
              Back to Careers
            </Button>
          </motion.div>
        )}
      </main>

      <footer className="mt-auto bg-[#0f172a] border-t border-gray-800">
        <Footer />
      </footer>
    </div>
  );
};

export default Careers;
