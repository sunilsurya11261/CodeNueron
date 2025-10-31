import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "@/api/apiClient";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const VerifyEmail = () => {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams.get("token");
      if (!token) {
        setStatus("error");
        setMessage("Invalid or missing verification token.");
        return;
      }

      try {
        const res = await api.get(`/api/auth/verify?token=${token}`);
        setStatus("success");
        setMessage(res.data || "Your email has been verified successfully!");
      } catch (err: any) {
        setStatus("error");
        const msg =
          err.response?.data ||
          "Verification failed. Token may be invalid or expired.";
        setMessage(msg);
      }
    };

    verifyEmail();
  }, [searchParams]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Card className="w-[400px] shadow-xl rounded-2xl text-center p-6">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-primary">
              {status === "loading" && "Verifying Email..."}
              {status === "success" && "✅ Email Verified"}
              {status === "error" && "❌ Verification Failed"}
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col items-center gap-4">
              {status === "loading" && (
                <Loader2 className="animate-spin w-10 h-10 text-indigo-500" />
              )}

              {status === "success" && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <CheckCircle2 className="text-green-500 w-16 h-16" />
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <XCircle className="text-red-500 w-16 h-16" />
                </motion.div>
              )}

              <p className="text-gray-700 text-md">{message}</p>

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <Button
                    className="mt-2 w-full"
                    onClick={() => navigate("/auth")}
                  >
                    Go to Login
                  </Button>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
