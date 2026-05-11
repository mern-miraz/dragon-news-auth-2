import GithubLogin from "./GithubLogin";
import GoogleLogin from "./GoogleLogin";

const SocialLogin = () => {
  return (
    <div>
      <h2 className="font-bold text-title leading-7.5"> Login With</h2>
      <div className="mt-3 grid grid-cols-1 gap-2">
        <GoogleLogin />
        <GithubLogin />
      </div>
    </div>
  );
};

export default SocialLogin;
