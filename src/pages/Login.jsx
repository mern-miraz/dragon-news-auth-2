import AuthFooter from "@/components/auth/AuthFooter";
import AuthHeader from "@/components/auth/AuthHeader";
import { AuthInput } from "@/components/auth/AuthInput";
import { useAuth } from "@/hooks/useAuth";

import useAuthForm from "@/hooks/useAuthForm";
import { motion } from "framer-motion";
import { useLocation } from "react-router";

const Login = () => {
  const { formData, handleChange, resetForm } = useAuthForm({
    email: "",
    password: "",
  });

  const { state: redirectPath } = useLocation();

  const { login } = useAuth(formData, resetForm);

  const handleLogin = async (e) => {
    e.preventDefault();
    await login(formData, resetForm, redirectPath);
  };

  return (
    <div className="flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white border border-gray-100 rounded-3xl shadow-lg p-8 md:p-10 space-y-6">
          <AuthHeader title="Login" subtitle="Welcome back! Please login." />

          <form onSubmit={handleLogin} className="space-y-5">
            <AuthInput
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            <AuthInput
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />

            <button className="w-full bg-secondary-custom text-white py-3 rounded-xl font-semibold">
              Login
            </button>
          </form>

          <AuthFooter type="login" />
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
