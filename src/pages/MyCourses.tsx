import { useTheme } from "@/contexts/ThemeContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const MyCourses = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();

  const courses = [
    {
      id: 1,
      title: "React Mastery Course",
      progress: 85,
      image: "https://i.imgur.com/reactBanner.jpg",
    },
    {
      id: 2,
      title: "Spring Boot Backend Development",
      progress: 60,
      image: "https://i.imgur.com/javaBanner.jpg",
    },
    {
      id: 3,
      title: "Java Fundamentals",
      progress: 100,
      image: "https://i.imgur.com/javaCore.jpg",
    },
  ];

  return (
    <div
      className={`min-h-screen p-10 ${
        theme === "dark" ? "bg-[#0f172a] text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <h1 className="text-3xl font-bold mb-8">🎓 My Courses</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card
            key={course.id}
            className={`hover:shadow-lg transition ${
              theme === "dark" ? "bg-[#1e293b]" : "bg-white"
            }`}
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-40 object-cover rounded-t-md"
            />
            <CardHeader>
              <CardTitle>{course.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={course.progress} />
              <p className="text-sm mt-2 text-gray-400">
                {course.progress}% completed
              </p>
              <Button
                className="mt-4 w-full"
                onClick={() => navigate(`/course/${course.id}`)}
              >
                Continue Learning
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
