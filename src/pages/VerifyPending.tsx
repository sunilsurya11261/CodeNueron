// src/pages/VerifyPending.tsx
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

const VerifyPending = () => (
  <div className="flex justify-center items-center min-h-screen bg-gray-100">
    <Card className="max-w-md w-full text-center shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary">Verify Your Email</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700 mb-4">
          We've sent a verification link to your email. Please check your inbox and verify your account before logging in.
        </p>
        <Button onClick={() => (window.location.href = "/auth")}>Back to Login</Button>
      </CardContent>
    </Card>
  </div>
);

export default VerifyPending;
