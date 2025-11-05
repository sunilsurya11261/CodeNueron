import { FileText, ClipboardList, BookCheck, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const exams = [
  {
    icon: FileText,
    title: "Engineering Exams",
    description: "JEE Main, JEE Advanced, EAMCET, VITEEE",
    gradient: "from-blue-400 via-cyan-400 to-indigo-400",
    glow: "shadow-blue-400/30",
    upcomingCount: 8,
  },
  {
    icon: ClipboardList,
    title: "Medical Exams",
    description: "NEET UG, NEET PG, AIIMS, JIPMER",
    gradient: "from-pink-400 via-rose-400 to-orange-400",
    glow: "shadow-pink-400/30",
    upcomingCount: 6,
  },
  {
    icon: BookCheck,
    title: "Management Exams",
    description: "CAT, XAT, SNAP, MAT, CMAT",
    gradient: "from-violet-400 via-purple-400 to-pink-400",
    glow: "shadow-purple-400/30",
    upcomingCount: 12,
  },
  {
    icon: Calendar,
    title: "Law Exams",
    description: "CLAT, AILET, LSAT India, MH CET Law",
    gradient: "from-sky-400 via-blue-400 to-indigo-400",
    glow: "shadow-sky-400/30",
    upcomingCount: 5,
  },
];

const ExamCategories = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-24 bg-gradient-to-b from-indigo-50 via-blue-50 to-white text-gray-800 overflow-hidden">
      <div className="container mx-auto px-6 text-center relative z-10">
        {/* ---------- Section Header ---------- */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-indigo-700">
          Explore <span className="text-blue-500">Exam Categories</span>
        </h2>
        <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
          Access detailed information, resources, and schedules for all major exams.
        </p>

        {/* ---------- Exam Cards ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {exams.map((exam, index) => {
            const Icon = exam.icon;
            return (
              <Card
                key={index}
                className={`relative overflow-hidden rounded-2xl border border-indigo-100 bg-white/80 backdrop-blur-md hover:shadow-xl ${exam.glow} transition-all duration-500 hover:-translate-y-2 group`}
              >
                {/* Gradient Highlight (soft overlay) */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${exam.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10 p-6 flex flex-col h-full">
                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div
                      className={`p-4 rounded-full bg-gradient-to-r ${exam.gradient} text-white shadow-md group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-8 w-8" />
                    </div>
                  </div>

                  {/* Title + Description */}
                  <h3 className="text-xl font-bold mb-2 text-indigo-800">{exam.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{exam.description}</p>
                  <p className="text-sm text-gray-500 mb-6">
                    📅 {exam.upcomingCount} upcoming exams
                  </p>

                  {/* Button */}
                  <Button
                    onClick={() => navigate("/examNotes")}
                    className="mt-auto w-full bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 text-white font-semibold rounded-full shadow-md hover:shadow-lg hover:brightness-110 transition-all duration-500"
                  >
                    View Details
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* ---------- Background Glow Effects ---------- */}
      <div className="absolute -top-20 left-1/2 w-96 h-96 bg-blue-200/40 blur-3xl rounded-full -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-200/40 blur-3xl rounded-full"></div>
    </section>
  );
};

export default ExamCategories;
