import { AuthContext } from "@/context/AuthContext";
import { useContext } from "react";
import { Navigate, useLocation } from "react-router";

const FullPageLoader = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary" />
        <p className="text-sm text-muted-foreground">
          Checking authentication...
        </p>
      </div>
    </div>
  );
};

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  const from = location.pathname;

  // 🔐 Auth checking state
  if (loading) {
    return <FullPageLoader />;
  }

  // 🔐 Authenticated
  if (user?.email) {
    return children;
  }

  // 🔐 Not authenticated → redirect with safe state
  return <Navigate to="/auth/login" replace state={{ from }} />;
};

export default PrivateRoute;
