import AuthFooter from "@/components/auth/AuthFooter";
import AuthHeader from "@/components/auth/AuthHeader";
import FormFields from "@/components/auth/components/FormFields";
import { registerFields } from "@/components/auth/form/registerFields";
import { useAuth } from "@/hooks/useAuth";
import useAuthForm from "@/hooks/useAuthForm";
import { motion } from "framer-motion";

const Register = () => {
  const { formData, handleChange, resetForm } = useAuthForm({
    name: "",
    photo: "",
    email: "",
    password: "",
  });

  const { register } = useAuth();

  const handleRegister = async (e) => {
    e.preventDefault();
    await register(formData, resetForm);
  };

  return (
    <div className="flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-white border border-gray-100 rounded-3xl shadow-lg p-8 md:p-10 space-y-6">
          <AuthHeader title="Register" subtitle="Create your new account." />

          <form onSubmit={handleRegister} className="space-y-5">
            <FormFields
              fields={registerFields}
              formData={formData}
              handleChange={handleChange}
            />

            <button className="w-full bg-secondary-custom text-white py-3 rounded-xl font-semibold">
              Register
            </button>
          </form>

          <AuthFooter type="register" />
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
