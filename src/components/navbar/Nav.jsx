import { NavLink } from "react-router";

const Nav = ({ links, onClick }) => {
  const linkClass = ({ isActive }) =>
    `transition hover:text-primary ${
      isActive ? "text-primary font-semibold" : ""
    }`;

  return (
    <>
      {links.map((link) => (
        <li key={link.path}>
          <NavLink to={link.path} className={linkClass} onClick={onClick}>
            {link.name}
          </NavLink>
        </li>
      ))}
    </>
  );
};

export default Nav;
