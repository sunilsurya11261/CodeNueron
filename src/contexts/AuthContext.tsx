import { createContext, useContext, useEffect, useState } from "react";
import api from "@/api/apiClient";
import { toast } from "sonner"; // ✅ make sure this is installed and imported

interface User {
  id?: number;
  email?: string;
  fullName?: string;
  token: string;
  profilePicture?: string;
  role?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  googleLogin: (userData: User) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  // ✅ SIGN IN FUNCTION WITH ERROR HANDLING
  const signIn = async (email: string, password: string) => {
    try {
      const res = await api.post("/api/auth/login", { email, password });
      const { token, email: userEmail, fullName, profilePicture, role } = res.data;

      if (token) {
        const fullUser: User = { email: userEmail, fullName, token, profilePicture, role: role || "USER" };
        localStorage.setItem("user", JSON.stringify(fullUser));
        setUser(fullUser);
        toast.success(`Welcome back, ${fullName || "User"}!`);
      } else {
        toast.error("Login failed. Please try again.");
      }
    } catch (err: any) {
      const message =
        err.response?.data?.role ||
        err.response?.data?.message ||
        "Invalid credentials. Please register first.";
      toast.error(message);
    }
  };

  // ✅ SIGN UP FUNCTION WITH EMAIL VERIFICATION MESSAGE
  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      const res = await api.post("/api/auth/register", { email, password, fullName });
      const { token, email: userEmail, profilePicture, role } = res.data;

      if (token) {
        const fullUser: User = { email: userEmail, fullName, token, profilePicture, role: role || "USER" };
        localStorage.setItem("user", JSON.stringify(fullUser));
        setUser(fullUser);

        // ✅ Updated message for verification
        toast.success("Account created successfully! Please check your email to verify your account before logging in.");
      } else {
        toast.error("Registration failed. Please try again.");
      }
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "This email is already registered.";
      toast.error(message);
    }
  };

  // 🌐 GOOGLE LOGIN
  const googleLogin = (userData: User) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    toast.success(`Welcome, ${userData.fullName || "Google User"}!`);
  };

  // 🚪 SIGN OUT
  const signOut = () => {
    localStorage.removeItem("user");
    setUser(null);
    toast.info("You’ve been signed out.");
  };

  return (
    <AuthContext.Provider value={{ user, loading, setUser, signIn, signUp, googleLogin, signOut }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
