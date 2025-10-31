import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useTheme } from "@/contexts/ThemeContext";
import { BarChart3, Clock, PlayCircle } from "lucide-react";

const CourseAnalytics = () => {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen p-10 ${
        theme === "dark" ? "bg-[#0f172a] text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <h1 className="text-3xl font-bold mb-8">📊 Course Analytics</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card className={`${theme === "dark" ? "bg-[#1e293b]" : "bg-white"}`}>
          <CardHeader>
            <CardTitle>Total Courses Enrolled</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">8</CardContent>
        </Card>

        <Card className={`${theme === "dark" ? "bg-[#1e293b]" : "bg-white"}`}>
          <CardHeader>
            <CardTitle>Total Watch Time</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-2 text-2xl font-bold">
            <Clock className="w-6 h-6" /> 42 hrs
          </CardContent>
        </Card>

        <Card className={`${theme === "dark" ? "bg-[#1e293b]" : "bg-white"}`}>
          <CardHeader>
            <CardTitle>Active Learning Streak</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">7 days 🔥</CardContent>
        </Card>
      </div>

      <Card className={`${theme === "dark" ? "bg-[#1e293b]" : "bg-white"}`}>
        <CardHeader>
          <CardTitle>Course Progress Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p>React Mastery Course</p>
            <Progress value={85} />
          </div>
          <div>
            <p>Spring Boot Backend</p>
            <Progress value={60} />
          </div>
          <div>
            <p>Java Fundamentals</p>
            <Progress value={100} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CourseAnalytics;
