import { useAuth } from "@/hooks/useAuth";
import { FaGoogle } from "react-icons/fa";
import { useLocation } from "react-router";
import SocialButton from "./SocialButton";
const GoogleLogin = () => {
  const { loginWithGoogle } = useAuth();
  const from = useLocation().state?.from;
  return (
    <SocialButton
      icon={FaGoogle}
      text="Login with Google"
      onClick={() => loginWithGoogle(from)}
    />
  );
};

export default GoogleLogin;
