import { AuthContext } from "@/context/AuthContext";
import { getAuthError } from "@/utils/getAuthError";
import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export const useAuth = () => {
  const auth = useContext(AuthContext);

  if (!auth) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  const { createUser, updateUser, signInUser, googleLogin } = auth;

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const register = async (formData, resetForm) => {
    setLoading(true);

    try {
      const result = await createUser(formData.email, formData.password);

      await updateUser({
        displayName: formData.name,
        photoURL: formData.photo,
      });

      toast.success("Account created successfully 🎉");

      resetForm();

      return result.user;
    } catch (error) {
      const message = getAuthError(error);

      toast.error(message);

      throw error;
    } finally {
      setLoading(false);
    }
  };

  const login = async (formData, resetForm, redirectPath) => {
    setLoading(true);

    try {
      const result = await signInUser(formData.email, formData.password);

      toast.success("Login successful 🎉");

      setTimeout(() => {
        navigate(redirectPath || "/", { replace: true });
      }, 0);

      resetForm();

      return result.user;
    } catch (error) {
      const message = getAuthError(error);

      toast.error(message);

      throw error;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (redirectPath) => {
    setLoading(true);

    try {
      const result = await googleLogin();

      toast.success("Google login successful 🎉");

      navigate(redirectPath || "/", { replace: true });

      return result.user;
    } catch (error) {
      toast.error(getAuthError(error));

      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    login,
    loginWithGoogle,
    loading,
  };
};
