import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import NotFound from "./pages/NotFound";
import ExamNotes from "@/pages/ExamsNotes";
import ExamNoteDetail from "@/pages/ExamNoteDetail";
import GoogleCallback from "./pages/Dashboard";
import OAuthRedirectHandler from "./pages/OAuthRedirectHandler";
import VerifyEmail from "./pages/VerifyEmail";
import VerifyPending from "./pages/VerifyPending";
import VideoDashboard from "./pages/VideoDashboard";
import CourseAnalytics from "./pages/CourseAnalytics";
import GenerateCertificate from "./pages/GenerateCertificate";
import MyCourses from "./pages/MyCourses";
import PaymentPage from "./pages/PaymentPage";
import OurServices from "./components/OurServices";
import ServiceDetails from "./pages/ServiceDetails";
import CodeLab from "./pages/CodeLab";

import { Toaster as AppToaster } from "@/components/ui/toaster";
import { Toaster as HotToast } from "react-hot-toast";
import { Toaster as Sonner } from "@/components/ui/sonner";
import ContactForm from "./components/ContactForm";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import AboutUs from "./pages/AboutUs";
import Careers from "./pages/Careers";
import ApplicationStatus from "./pages/ApplicationStatus";
import ApplicationTracker from "./pages/ApplicationTracker";
// import ChatRoom from "./pages/ChatRoom";
import ProtectedRoute from "@/components/ProtectedRoute";

const queryClient = new QueryClient();

// ✅ Route wrapper to access user from context
const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/examNotes" element={<ExamNotes />} />
      <Route path="/exam-notes/:subject" element={<ExamNoteDetail />} />
      <Route path="/google-callback" element={<GoogleCallback />} />
      <Route path="/oauth2/redirect" element={<OAuthRedirectHandler />} />
      <Route path="/verify-pending" element={<VerifyPending />} />
      <Route path="/course/:id" element={<VideoDashboard />} />
      <Route path="/course-analytics" element={<CourseAnalytics />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/services" element={<OurServices />} />
      <Route path="/services/:serviceId" element={<ServiceDetails />} />
      <Route path="/generate-certificate" element={<GenerateCertificate />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<ContactForm />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/application-status" element={<ApplicationStatus />} />
      <Route path="/application-tracker" element={<ApplicationTracker />} />
      <Route path="/verify" element={<VerifyEmail />} />
      <Route path="/code-lab" element={<CodeLab />} />

      {/* ✅ Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-courses"
        element={
          <ProtectedRoute>
            <MyCourses />
          </ProtectedRoute>
        }
      />
      {/* <Route
        path="/chatroom"
        element={
          <ProtectedRoute>
            <ChatRoom user={user} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/:courseId"
        element={
          <ProtectedRoute>
            <ChatRoom user={user} />
          </ProtectedRoute>
        }
      /> */}

      {/* Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AppToaster />
      <Sonner />
      <HotToast position="top-center" />

      <ThemeProvider>
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
