import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, PlayCircle, BookOpen, Sun, Moon } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const VideoDashboard: React.FC = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme(); // ✅ Access global theme context

  const course = {
    title: "React Mastery Course",
    duration: "12 Hours",
    category: "Web Development",
    description:
      "Master React from the ground up — components, state management, hooks, routing, and real-world projects.",
    whatYouWillLearn: [
      "Fundamentals of Programming",
      "Core Java (Detailed)",
      "JDBC and JEE (Servlets, JSP, Thymeleaf)",
      "Hibernate and JPA specifications",
      "Spring Core and Spring Boot",
      "Spring JDBC, ORM, Data JPA, and AOP",
      "Spring MVC & REST",
      "Microservices & Real-time tools (Maven, Gradle, Log4J, Junit, Splunk, Putty, Jacoco)",
    ],
    videos: [
      { id: 1, title: "Introduction to React", url: "https://www.youtube.com/embed/dGcsHMXbSOA", duration: "10:23" },
      { id: 2, title: "JSX and Rendering Elements", url: "https://www.youtube.com/embed/Ke90Tje7VS0", duration: "14:40" },
      { id: 3, title: "Components & Props", url: "https://www.youtube.com/embed/MhkGQAoc7bc", duration: "15:45" },
      { id: 4, title: "State and Lifecycle", url: "https://www.youtube.com/embed/DPnqb74Smug", duration: "13:12" },
      { id: 5, title: "Handling Events in React", url: "https://www.youtube.com/embed/ZbYgX48G2nA", duration: "12:30" },
      { id: 6, title: "React Hooks Explained", url: "https://www.youtube.com/embed/f687hBjwFcM", duration: "20:55" },
      { id: 7, title: "React Router Deep Dive", url: "https://www.youtube.com/embed/Law7wfdg_ls", duration: "18:10" },
    ],
  };

  const progress = ((currentVideo + 1) / course.videos.length) * 100;

  return (
    <div
      className={`h-screen flex flex-col overflow-hidden transition-colors duration-300 ${
        theme === "dark" ? "bg-[#0f1117] text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* ---------------- Header ---------------- */}
      <header
        className={`flex justify-between items-center px-8 py-4 shadow-md border-b ${
          theme === "dark" ? "bg-[#161a23] border-gray-800" : "bg-white border-gray-200"
        }`}
      >
        <div className="flex items-center gap-3">
          <BookOpen className="h-8 w-8 text-primary" />
          <Link to="/" className="flex items-center gap-2" aria-label="Go to homepage">
            <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              CodeNeuron
            </span>
          </Link>
        </div>

        <nav className="flex items-center gap-6">
          <button
            onClick={() => navigate("/course-analytics")}
            className="text-sm font-medium text-black-300 hover:text-blue-400 transition"
          >
            Course Analytics
          </button>
          <button
            onClick={() => navigate("/generate-certificate")}
            className="text-sm font-medium text-black-300 hover:text-blue-400 transition"
          >
            Generate Certificate
          </button>

          {/* 🌙 / ☀️ Theme toggle button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-700 transition"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-gray-700" />}
          </button>
        </nav>
      </header>

      {/* ---------------- Main Layout ---------------- */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Video Player & Details */}
        <main className="flex-1 overflow-y-auto px-10 py-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
          <div className="w-full h-[60vh] bg-black rounded-2xl shadow-lg overflow-hidden">
            <iframe
              className="w-full h-full"
              src={course.videos[currentVideo].url}
              title={course.videos[currentVideo].title}
              allowFullScreen
            />
          </div>

          <div>
            <h2 className="text-3xl font-semibold mb-1">{course.title}</h2>
            <p className="text-black-400 text-sm">
              {course.duration} • {course.category}
            </p>
          </div>

          {/* Tabs Section */}
          <Tabs defaultValue="overview" className="w-full">
            <TabsList
              className={`rounded-xl p-1 w-fit ${
                theme === "dark" ? "bg-[#1c2029] text-gray-300" : "bg-gray-200 text-gray-700"
              }`}
            >
              <TabsTrigger value="overview" className="px-4 py-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg">
                Overview
              </TabsTrigger>
              <TabsTrigger value="notes" className="px-4 py-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg">
                Notes
              </TabsTrigger>
              <TabsTrigger value="resources" className="px-4 py-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg">
                Resources
              </TabsTrigger>
              <TabsTrigger value="feedback" className="px-4 py-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-lg">
                Feedback
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <p className="text-black-400 mb-4">{course.description}</p>
              <h3 className="text-lg font-semibold mb-3">What you'll learn 🎯</h3>
              <ul className="list-disc pl-5 text-black-400 space-y-1">
                {course.whatYouWillLearn.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="notes" className="text-gray-400 mt-4">
              <p>📝 You can upload or view your saved notes for each lecture here.</p>
            </TabsContent>

            <TabsContent value="resources" className="text-gray-400 mt-4">
              <p>📚 Downloadable materials, links, and source code for projects will be available here.</p>
            </TabsContent>

            <TabsContent value="feedback" className="text-gray-400 mt-4">
              <p>💬 Share your feedback and suggestions to improve this course.</p>
            </TabsContent>
          </Tabs>
        </main>

        {/* Right: Video List */}
        <aside
          className={`w-[400px] border-1 overflow-y-auto p-5 scrollbar-ultra-thin scrollbar-thumb-gray-600 scrollbar-track-transparent ${
            theme === "dark" ? "bg-[#161a23] border-gray-800" : "bg-gray-50 border-gray-300"
          }`}
        >
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <BookOpen size={20} /> Course Progress
          </h2>
          <Progress value={progress} className="mb-5 h-2 bg-gray-700" />
          <p className="text-sm text-gray-400 mb-6">{Math.round(progress)}% completed</p>

          <h3 className="text-lg font-semibold mb-3">Video Classes 🎥</h3>
          <ul className="space-y-3">
            {course.videos.map((video, index) => (
              <li
                key={video.id}
                onClick={() => setCurrentVideo(index)}
                className={`p-3 rounded-xl cursor-pointer flex justify-between items-center transition ${
                  index === currentVideo
                    ? "bg-blue-600 text-white"
                    : theme === "dark"
                    ? "bg-[#1e2330] hover:bg-[#252b3b]"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  {index === currentVideo ? <PlayCircle size={20} /> : <CheckCircle size={20} />}
                  <div>
                    <h4 className="font-medium">{video.title}</h4>
                    <p className="text-sm text-gray-400">{video.duration}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default VideoDashboard;
