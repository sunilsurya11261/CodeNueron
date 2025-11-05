import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { BookOpen } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import api from "@/api/apiClient";

const Auth = () => {
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signUpFullName, setSignUpFullName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { signIn, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  // ✅ Sign In handler
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email: signInEmail,
        password: signInPassword,
      });

      if (res.data?.token) {
        toast.success("Login successful! Redirecting...");
        signIn(signInEmail, signInPassword);
        navigate("/dashboard");
      } else {
        toast.error("Login failed. Please try again.");
      }
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Invalid credentials or unverified email.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Sign Up handler (with email verification)
  // ✅ Sign Up handler (improved toast messages + redirect)
// ✅ Sign Up handler (with email verification)
const handleSignUp = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  if (!signUpFullName.trim() || !signUpEmail.trim() || !signUpPassword.trim()) {
    toast.error("Please fill in all required fields.");
    setLoading(false);
    return;
  }

  try {
    const res = await api.post("/api/auth/register", {
      fullName: signUpFullName,
      email: signUpEmail,
      password: signUpPassword,
    });

    // ✅ Handle backend message dynamically
    if (res.data?.message) {
      toast.success(res.data.message);
      console.log("working..................");
    } else {
      toast.success("Account created successfully! Please check your email for verification.");
    }

    // ✅ Optional redirect after a short delay
    setTimeout(() => navigate("/verify-pending"), 2000);

  } catch (err: any) {
    console.error("Signup error details:", err);
    const errorMsg =
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.response?.data ||
      "Signup failed. Please try again.";

    console.log("Not Workingg........");
    toast.error(errorMsg);
  } finally {
    setLoading(false);
  }
};


  // ✅ Google OAuth (redirect to backend)
  const handleGoogleSignIn = () => {
   window.location.href = "http://localhost:9090/api/auth/oauth2/authorize/google";

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-primary/10 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              CodeNeuron
            </span>
          </div>
          <CardTitle>Welcome</CardTitle>
          <CardDescription>
            Sign in or create an account to access courses
          </CardDescription>
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="signin">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            {/* ✅ Sign In Tab */}
            <TabsContent value="signin">
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </form>

              <div className="my-4 flex items-center gap-2">
                <hr className="flex-grow border-gray-300" />
                <span className="text-gray-400">OR</span>
                <hr className="flex-grow border-gray-300" />
              </div>

              <Button
                variant="outline"
                className="w-full flex items-center justify-center gap-2"
                onClick={handleGoogleSignIn}
                disabled={loading}
              >
                <FcGoogle /> Continue with Google
              </Button>
            </TabsContent>

            {/* ✅ Sign Up Tab */}
            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input
                    type="text"
                    value={signUpFullName}
                    onChange={(e) => setSignUpFullName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={signUpEmail}
                    onChange={(e) => setSignUpEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input
                    type="password"
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Creating account..." : "Create Account"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
