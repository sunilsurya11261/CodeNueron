import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext"; // <-- import ThemeProvider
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



const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ThemeProvider> {/* <-- wrap your entire app */}
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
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
                  <Route path="/my-courses" element={<MyCourses />} />
              <Route path="*" element={<NotFound />} />
              <Route path="/verify" element={<VerifyEmail />} /> {/* ✅ Added */}
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </ThemeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
