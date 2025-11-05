import { BookOpen, CodeXml, Bot, Code, Database, Infinity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const courses = [
  {
    icon: Code,
    title: "Web Development",
    description: "MERN Stack, Angular, JavaScript, HTML, CSS & more.",
    colleges: "8+ Courses on Web Development",
    gradient: "from-sky-400 via-blue-400 to-indigo-400",
  },
  {
    icon: Database,
    title: "Data Analytics",
    description: "Master Excel, Power BI, SQL, and advanced analytics tools.",
    colleges: "Data Analytics BootCamp",
    gradient: "from-indigo-400 via-blue-400 to-cyan-400",
  },
  {
    icon: CodeXml,
    title: "Programming",
    description: "C, C++, Java BootCamp, JavaScript Fundamentals & more.",
    colleges: "5+ Courses on Programming",
    gradient: "from-cyan-400 via-sky-400 to-blue-400",
  },
  {
    icon: BookOpen,
    title: "Live Courses",
    description: "Full Stack Java, MERN Stack, AI Developer Live Classes.",
    colleges: "3+ Live Class Courses",
    gradient: "from-blue-400 via-indigo-400 to-purple-400",
  },
  {
    icon: Bot,
    title: "Artificial Intelligence",
    description: "AIOps, ParlAI Chatbot, and Mastering AI Projects.",
    colleges: "5+ Courses on Artificial Intelligence",
    gradient: "from-indigo-400 via-violet-400 to-purple-400",
  },
  {
    icon: Infinity,
    title: "DevOps",
    description: "Linux, Docker, Kubernetes, Jenkins, Git, Terraform & more.",
    colleges: "7+ Courses on DevOps",
    gradient: "from-sky-400 via-blue-400 to-indigo-400",
  },
];

const PopularCourses = () => {
  return (
    <section className="relative py-24 bg-gradient-to-b from-blue-50 via-sky-100 to-blue-50 text-gray-800 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* ----- Section Header ----- */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-gray-800">
            Explore Our <span className="text-blue-500">Popular Courses</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn industry-demand skills with interactive, real-world projects and mentorship.
          </p>
        </div>

        {/* ----- Courses Grid ----- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.map((course, index) => {
            const Icon = course.icon;
            return (
              <Card
                key={index}
                className="relative overflow-hidden bg-white/70 backdrop-blur-lg border border-blue-100 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Gradient Overlay */}
                <div
                  className={`absolute inset-0 opacity-20 bg-gradient-to-r ${course.gradient}`}
                ></div>

                <CardHeader className="relative z-10 flex flex-col items-center text-center space-y-4 pt-8">
                  <div
                    className={`p-4 rounded-full bg-gradient-to-r ${course.gradient} shadow-md`}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-semibold text-gray-800">
                    {course.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10 text-center space-y-3 pb-8 px-4">
                  <p className="text-gray-600 text-sm">{course.description}</p>
                  <p className="text-blue-500 font-medium text-sm">
                    {course.colleges}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Decorative glow effect */}
        <div className="absolute -top-20 left-1/2 w-96 h-96 bg-blue-200/40 blur-3xl rounded-full -translate-x-1/2"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-sky-200/40 blur-3xl rounded-full"></div>
      </div>
    </section>
  );
};

export default PopularCourses;
