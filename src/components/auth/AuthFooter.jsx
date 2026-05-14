import GoogleLogin from "@/components/auth/social/GoogleLogin";
import { Link } from "react-router";

const AuthFooter = ({
  type = "login", // login | register
}) => {
  return (
    <div className="space-y-5">
      {/* OR Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>

        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-4 text-base-200">OR</span>
        </div>
      </div>

      {/* Google Login */}
      <GoogleLogin />

      {/* Bottom Text */}
      <p className="text-center text-base-200">
        {type === "login" ? (
          <>
            Don’t have an account?{" "}
            <Link
              to="/auth/register"
              className="text-secondary-custom font-semibold"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              to="/auth/login"
              className="text-secondary-custom font-semibold"
            >
              Login
            </Link>
          </>
        )}
      </p>
    </div>
  );
};

export default AuthFooter;
