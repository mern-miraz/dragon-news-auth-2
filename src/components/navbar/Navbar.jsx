import { AuthContext } from "@/context/AuthContext";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { Menu, X } from "lucide-react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router";

import MobileMenu from "./MobileMenu";
import Nav from "./Nav";
import { links } from "./links";

const NavbarSkeleton = () => {
  return (
    <div className="flex items-center gap-3">
      {/* Avatar Skeleton */}
      <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>

      {/* Text Skeleton */}
      <div className="space-y-2">
        <div className="h-3 w-20 rounded bg-gray-200 animate-pulse"></div>
        <div className="h-3 w-14 rounded bg-gray-200 animate-pulse"></div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const direction = useScrollDirection();
  const navigate = useNavigate();

  const { user, signOutUser, loading } = useContext(AuthContext);

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOutUser();
    navigate("/");
  };

  return (
    <section
      className={`sticky top-0 z-50 will-change-transform bg-white/70 backdrop-blur-md transition-transform duration-300 ${
        direction === "down" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4">
        {/* LOGO */}
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold text-primary cursor-pointer"
        >
          NewsPortal
        </h1>

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex items-center gap-6 text-lg">
          <Nav links={links} />
        </ul>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {/* AUTH BUTTON / LOADING */}
          {loading ? (
            <NavbarSkeleton />
          ) : user ? (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-primary text-white hover:opacity-90 transition cursor-pointer"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => navigate("/auth/login")}
              className="px-4 py-2 rounded-xl bg-primary text-white hover:opacity-90 transition cursor-pointer"
            >
              Login
            </button>
          )}

          {/* MOBILE BUTTON */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <MobileMenu
        menuOpen={menuOpen}
        links={links}
        closeMenu={() => setMenuOpen(false)}
      />
    </section>
  );
};

export default Navbar;
