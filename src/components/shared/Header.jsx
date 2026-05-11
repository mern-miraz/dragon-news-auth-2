import logo from "../../assets/logo.png";
import LiveDate from "../LiveDate/LiveDate";

const Header = () => {
  return (
    <header className="flex flex-col items-center justify-center py-8 md:py-10 border-b">
      {/* Logo */}
      <div className="w-40 md:w-52">
        <img
          src={logo}
          alt="News Portal Logo"
          className="w-full object-contain"
        />
      </div>

      {/* Tagline */}
      <p className="mt-4 text-center text-sm md:text-lg font-medium text-muted-foreground">
        Journalism Without Fear or Favour
      </p>

      {/* Date */}
      <div className="mt-2">
        <LiveDate />
      </div>
    </header>
  );
};

export default Header;
