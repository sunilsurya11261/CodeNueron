// ExamNotes.jsx
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext"; // Theme context
import api from "@/api/apiClient";
import Header from "@/components/Header";
import {
  BookOpen,
  Calculator,
  FlaskConical,
  Code2,
  PenTool,
  Database,
  Cpu,
  Server,
  Layers,
  Monitor,
  Key,
  Shield,
  GitBranch,
  FileText,
} from "lucide-react";

const subjects = [
  { name: "Mathematics", icon: Calculator, color: "bg-blue-500" },
  { name: "Physics", icon: FlaskConical, color: "bg-green-500" },
  { name: "Chemistry", icon: BookOpen, color: "bg-yellow-500" },
  { name: "Computer Science", icon: Code2, color: "bg-purple-500" },
  { name: "English", icon: PenTool, color: "bg-pink-500" },
  { name: "Data Structures", icon: Layers, color: "bg-indigo-500" },
  { name: "Algorithms", icon: Code2, color: "bg-purple-500" },
  { name: "Operating Systems", icon: Cpu, color: "bg-green-500" },
  { name: "Databases", icon: Database, color: "bg-yellow-500" },
  { name: "Computer Networks", icon: Server, color: "bg-indigo-500" },
  { name: "Software Engineering", icon: Monitor, color: "bg-pink-500" },
  { name: "Cyber Security", icon: Shield, color: "bg-red-500" },
  { name: "Web Development", icon: FileText, color: "bg-teal-500" },
  { name: "Version Control (Git)", icon: GitBranch, color: "bg-orange-500" },
  { name: "Compiler Design", icon: Key, color: "bg-cyan-500" },
];

const ExamNotes = () => {
  const { user, loading: authLoading } = useAuth();
  const { theme } = useTheme(); // Get current theme
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [examNotes, setExamNotes] = useState([]);
  const headerRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) fetchExamNotes();
  }, [user]);

  useEffect(() => {
    if (headerRef.current) setOffset(headerRef.current.offsetHeight);
  }, []);

  const fetchExamNotes = async () => {
    try {
      const response = await api.get("/examNotes", {
        headers: user ? { Authorization: `Bearer ${user.token}` } : {},
      });
      setExamNotes(response.data);
    } catch (error) {
      setExamNotes([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className={`text-center py-10 ${theme === "dark" ? "text-gray-300" : "text-gray-500"}`}>
        Loading...
      </div>
    );

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-gray-900"
      }`}
    >
      <Header ref={headerRef} />
      <div style={{ height: offset }} />

      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1
            className="text-5xl font-extrabold mb-4"
            style={{ fontFamily: "'Poppins', sans-serif'" }}
          >
            📘 CSE Exam Notes
          </h1>
          <p className="text-lg">
            Browse through subjects and access important notes for your exams.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {(examNotes.length > 0 ? examNotes : subjects).map((item, idx) => {
            const Icon = item.icon || BookOpen;
            const title = item.title || item.name;
            const description = item.description || "Click to view detailed notes and materials.";
            const color = item.color || "bg-gray-400";

            return (
              <div
                key={title}
                onClick={() =>
                  navigate(
                    examNotes.length > 0
                      ? `/exam-notes/${item.id}`
                      : `/exam-notes/${item.name.toLowerCase().replace(/\s/g, "-")}`
                  )
                }
                className={`group cursor-pointer rounded-2xl p-6 shadow-md transition duration-300 transform hover:-translate-y-2 hover:shadow-2xl ${
                  theme === "dark"
                    ? "bg-gray-800 border border-gray-700"
                    : "bg-white border border-gray-200"
                }`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div
                  className={`w-20 h-20 ${color} rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg`}
                >
                  <Icon size={30} />
                </div>
                <h2
                  className={`text-xl font-semibold text-center mb-2 ${
                    theme === "dark" ? "text-gray-100" : "text-gray-800"
                  }`}
                >
                  {title}
                </h2>
                <p
                  className={`text-center text-sm ${
                    theme === "dark" ? "text-gray-300" : "text-gray-500"
                  }`}
                >
                  {description}
                </p>
              </div>
            );
          })}
        </div>
      </main>

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&display=swap');
        `}
      </style>
    </div>
  );
};

export default ExamNotes;
