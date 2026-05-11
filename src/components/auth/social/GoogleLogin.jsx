import { FaGoogle } from "react-icons/fa";
import SocialButton from "./SocialButton";

const GoogleLogin = () => {
  const handleGoogleLogin = () => {
    console.log("google login");
  };

  return (
    <SocialButton
      icon={FaGoogle}
      text="Login with Google"
      onClick={handleGoogleLogin}
    />
  );
};

export default GoogleLogin;
