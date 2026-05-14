import SocialLogin from "@/components/auth/social/SocialLogin";
import FindUs from "./FindUs";
import Qzone from "./Qzone";

const RightAside = () => {
  return (
    <div className="sticky top-24 space-y-4">
      <SocialLogin />
      <FindUs />
      <Qzone />
    </div>
  );
};

export default RightAside;
