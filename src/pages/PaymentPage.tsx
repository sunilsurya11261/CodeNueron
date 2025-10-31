import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import api from "@/api/apiClient";
import { useAuth } from "@/contexts/AuthContext";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  // ✅ Receive course info from navigate()
  const course = location.state?.course;

  useEffect(() => {
    if (!course) {
      navigate("/courses");
    }
  }, [course, navigate]);

  const handlePayment = async () => {
    if (!user?.token) {
      toast({
        title: "Authentication required",
        description: "Please sign in to enroll.",
      });
      navigate("/auth");
      return;
    }

    // 💳 Simulate payment delay
    toast({
      title: "Processing Payment...",
      description: "Please wait a moment.",
    });

    setTimeout(async () => {
      try {
        await api.post(
          "/api/enrollments",
          { courseId: course.id },
          { headers: { Authorization: `Bearer ${user.token}` } }
        );

        toast({
          title: "Payment Successful 🎉",
          description: `You are now enrolled in ${course.title}`,
        });

        // ✅ Redirect to courses page after success
        navigate("/courses", { state: { enrolledCourseId: course.id } });
      } catch (error: any) {
        toast({
          title: "Enrollment failed",
          description: error.response?.data?.message || error.message,
          variant: "destructive",
        });
      }
    }, 2000);
  };

  if (!course) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
      <Card className="p-8 shadow-lg w-[400px] text-center bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Complete Your Payment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-lg text-gray-700 dark:text-gray-300">
            <strong>Course:</strong> {course.title}
          </div>
          <div className="text-xl font-semibold text-primary">
            ₹{course.price.toFixed(2)}
          </div>
          <Button
            className="w-full bg-primary text-white hover:bg-primary/90"
            onClick={handlePayment}
          >
            Pay Now
          </Button>
          <Button
            variant="outline"
            className="w-full mt-2"
            onClick={() => navigate("/courses")}
          >
            Cancel
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentPage;
