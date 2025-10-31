import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const OAuthRedirectHandler = () => {
  const navigate = useNavigate();
  const { googleLogin } = useAuth();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const email = params.get("email");
    const fullName = params.get("fullName");
    const profilePicture = params.get("profilePicture");

    if (token && email) {
      googleLogin({
        token,
        email,
        fullName: fullName || "",
        profilePicture: profilePicture || "",
      });

      navigate("/dashboard"); // or home page
    } else {
      navigate("/auth"); // if something went wrong
    }
  }, [navigate]);

  return <div>Signing you in...</div>;
};

export default OAuthRedirectHandler;
