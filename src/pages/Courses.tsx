import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/api/apiClient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Clock, Award, BookOpen } from "lucide-react";

interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  level: string;
  category: string;
  isPublished: boolean;
  image: string;
}

const Courses = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch courses on mount
  useEffect(() => {
    fetchCourses();
  }, []);

  // ✅ Fetch enrollments whenever user changes
  useEffect(() => {
    if (user?.token) fetchEnrollments();
  }, [user]);

  // ✅ Fetch all courses
  const fetchCourses = async () => {
    try {
      const response = await api.get("/api/courses");
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];

      const formattedData = data.map((course) => ({
        ...course,
        isPublished: course.isPublished,
        price: typeof course.price === "number" ? course.price : 999,
      }));
      setCourses(formattedData);
    } catch (error) {
      console.error("Error fetching courses:", error);
      toast({
        title: "Error loading courses",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch enrolled courses for logged-in user
  const fetchEnrollments = async () => {
    if (!user?.token) return;

    try {
      const response = await api.get("/api/enrollments", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      const enrolledIds = response.data.map((e: any) => e.course.id);
      setEnrolledCourseIds(enrolledIds);
    } catch (error) {
      console.error("Error fetching enrollments:", error);
      toast({
        title: "Failed to fetch enrollments",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  };

  // ✅ Enroll user in a course
  const handleEnroll = async (courseId: number) => {
    if (!user?.token) {
      toast({
        title: "Authentication required",
        description: "Please sign in to enroll in courses.",
      });
      navigate("/auth");
      return;
    }

    try {
      await api.post(
        "/api/enrollments",
        { courseId },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      toast({
        title: "Enrolled successfully!",
        description: "You can now access this course from your dashboard.",
      });

      setEnrolledCourseIds((prev) => [...prev, courseId]);
    } catch (error: any) {
      toast({
        title: "Enrollment failed",
        description: error.response?.data?.message || error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-800 dark:text-gray-200">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 transition-colors duration-500">
      <Header />

      <main className="container mx-auto px-4 py-12">
        {/* ✅ Title Section */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold mb-2 tracking-tight text-gray-800 dark:text-gray-100">
            Our Courses
          </h1>
          <p className="text-muted-foreground text-lg dark:text-gray-400">
            Explore our comprehensive collection of tech courses designed for every level
          </p>
        </div>

        {/* ✅ Course Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const isEnrolled = enrolledCourseIds.includes(course.id);

            return (
              <Card
                key={course.id}
                className="group flex flex-col overflow-hidden shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 rounded-2xl bg-white dark:bg-gray-800"
              >
                {/* ✅ Course Image */}
                {course.image ? (
                  <div className="relative">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* ✅ Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-t-2xl"></div>
                    {/* ✅ Category Badge on image */}
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white/90 text-gray-800 dark:bg-gray-900/70 dark:text-gray-100 shadow-sm">
                        {course.category}
                      </Badge>
                    </div>
                  </div>
                ) : (
                  <div className="h-60 bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-300">
                    No Image
                  </div>
                )}

                {/* ✅ Course Content */}
                <CardHeader className="px-5 pt-5 pb-3">
                  <CardTitle className="text-xl font-semibold text-gray-800 dark:text-gray-100 group-hover:text-primary transition-colors duration-300">
                    {course.title}
                  </CardTitle>

                  {/* ❌ Commented out description */}
                  {/* <CardDescription className="line-clamp-2 text-gray-600 dark:text-gray-400 mt-1">
                    {course.description}
                  </CardDescription> */}
                </CardHeader>

                <CardContent className="px-5 pb-3 flex-1">
                  <div className="flex items-center justify-between text-sm text-muted-foreground dark:text-gray-400 mb-3">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      {course.level}
                    </div>
                  </div>

                  <div className="text-2xl font-bold text-primary">
                    ₹{course.price.toFixed(2)}
                  </div>
                </CardContent>

                {/* ✅ Enroll Button */}
                <CardFooter className="p-5 pt-0">
                  {isEnrolled ? (
                    <Button
                      className="w-full bg-green-50 dark:bg-green-900/40 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-700 hover:bg-green-100 dark:hover:bg-green-800 transition-all"
                      variant="outline"
                      onClick={() => navigate("/dashboard")}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Go to Dashboard
                    </Button>
                  ) : (
                    <Button
                      className="w-full bg-primary text-white hover:bg-primary/90 transition-all"
                      onClick={() => navigate("/payment", { state: { course } })}
                    >
                      Enroll Now
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
