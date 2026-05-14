import { FaGithub } from "react-icons/fa";
import SocialButton from "./SocialButton";

const GithubLogin = () => {
  const hangleGithubLogin = () => {};
  return (
    <div className="w-full">
      <SocialButton
        icon={FaGithub}
        text="Login with Github"
        onClick={hangleGithubLogin}
      />
    </div>
  );
};

export default GithubLogin;
