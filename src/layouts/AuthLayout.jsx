import Navbar from "@/components/navbar/Navbar";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="bg-base-500">
      <section className="max-w-[1140px] mx-auto px-3">
        <Navbar />
        <Outlet />
      </section>
    </div>
  );
};

export default AuthLayout;
