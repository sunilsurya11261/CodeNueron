import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/api/apiClient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, Award } from "lucide-react";

interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: string;
  category: string;
  imageUrl?: string;
}

interface EnrolledCourse {
  id: string;
  progress: number;
  completed: boolean;
  enrolledAt: string;
  course: Course;
}

const Dashboard = () => {
  const { user, setUser, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [enrollments, setEnrollments] = useState<EnrolledCourse[]>([]);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/auth");
    }
  }, [setUser, navigate]);

  // Fetch Enrollments
  useEffect(() => {
    if (user?.token) {
      fetchEnrollments();
    }
  }, [user?.token]);

  const fetchEnrollments = async () => {
    try {
      const res = await api.get(`/api/enrollments`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      setEnrollments(res.data || []);
    } catch (err) {
      console.error("Failed to fetch enrollments:", err);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg font-semibold text-foreground">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background text-foreground transition-colors duration-300">
      <Header />

      <main className="container mx-auto px-6 py-12">
        {/* User Info Section */}
        <div className="mb-10 flex items-center gap-5">
          <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-500 overflow-hidden border-2 border-border">
            {user?.profilePicture && user.profilePicture.trim() !== "" ? (
              <img
                src={user.profilePicture}
                alt={user.fullName || "User"}
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.style.display = "none";
                  const fallback = document.createElement("span");
                  fallback.textContent =
                    user?.fullName?.charAt(0).toUpperCase() ||
                    user?.email?.charAt(0).toUpperCase() ||
                    "?";
                  fallback.className =
                    "text-white font-bold text-2xl flex items-center justify-center w-full h-full";
                  e.currentTarget.parentElement?.appendChild(fallback);
                }}
              />
            ) : (
              <span className="text-white font-bold text-2xl">
                {user?.fullName?.charAt(0).toUpperCase() ||
                  user?.email?.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">
              Welcome, {user?.fullName || user?.email}
            </h1>
            <p className="text-muted-foreground">
              Continue your journey and level up your skills 🚀
            </p>
          </div>
        </div>

        {/* Course Section */}
        {enrollments.length === 0 ? (
          <Card className="bg-card text-card-foreground border border-border text-center py-10">
            <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No courses enrolled yet</h3>
            <p className="text-muted-foreground mb-4">
              Start your learning journey by exploring our courses
            </p>
            <Button
              onClick={() => navigate("/courses")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90"
            >
              Browse Courses
            </Button>
          </Card>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {enrollments.map((enrollment) => (
              <Card
                key={enrollment.id}
                className="bg-card border border-border hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 rounded-2xl overflow-hidden flex flex-col"
              >
                {/* Course Thumbnail */}
                <div className="relative w-full h-44 overflow-hidden">
                  <img
                    src={
                      enrollment.course.imageUrl ||
                      "https://res.cloudinary.com/upwork-cloud/image/upload/c_scale,w_1000/v1698306546/catalog/1717447295191400448/ig9poax3eok1a9wbznz4.jpg"
                    }
                    alt={enrollment.course.title}
                    className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <CardHeader className="flex-grow">
                  <CardTitle className="text-lg font-bold line-clamp-2 text-foreground">
                    {enrollment.course.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="mt-auto space-y-4">
                  {/* Course Info */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />{" "}
                      <span>{enrollment.course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4" />{" "}
                      <span>{enrollment.course.level}</span>
                    </div>
                  </div>

                  {/* Continue Button */}
                  <Button
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90"
                    onClick={() => navigate(`/course/${enrollment.course.id}`)}
                  >
                    Continue Learning
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
