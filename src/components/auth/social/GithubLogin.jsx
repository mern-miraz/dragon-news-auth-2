import { FaGithub } from "react-icons/fa";
import SocialButton from "./SocialButton";

const GithubLogin = () => {
  const hangleGithubLogin = () => {
    console.log("Github Login");
  };
  return (
    <div className="w-full">
      <SocialButton
        icon={FaGithub}
        text="Login with Google"
        onClick={hangleGithubLogin}
      />
    </div>
  );
};

export default GithubLogin;
