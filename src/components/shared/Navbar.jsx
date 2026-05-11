import { useScrollDirection } from "@/hooks/useScrollDirection";
import { CircleUser } from "lucide-react";
import { NavLink } from "react-router";

const Navbar = () => {
  const direction = useScrollDirection();

  const linkClass = ({ isActive }) =>
    `transition hover:text-primary ${
      isActive ? "text-primary font-semibold" : ""
    }`;

  return (
    <section
      className={`sticky top-0 z-50 flex items-center justify-between py-4 backdrop-blur-md bg-white/80 transition-transform duration-300 ${
        direction === "down" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* LEFT (Logo placeholder) */}
      <div className="text-xl font-bold text-primary">NewsPortal</div>

      {/* CENTER LINKS */}
      <div>
        <ul className="flex items-center gap-6 text-lg font-normal text-base-200">
          <li>
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="#" className={linkClass}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="#" className={linkClass}>
              Career
            </NavLink>
          </li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        <CircleUser size={38} className="text-gray-600" />

        <button className="rounded-tr-2xl rounded-bl-2xl bg-primary px-8 py-2 font-semibold text-white transition hover:opacity-90">
          Login
        </button>
      </div>
    </section>
  );
};

export default Navbar;
