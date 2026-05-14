import Nav from "./Nav";

const MobileMenu = ({ menuOpen, links, closeMenu }) => {
  if (!menuOpen) return null;

  return (
    <div className="md:hidden px-4 pb-4">
      <ul className="flex flex-col gap-4 text-lg">
        <Nav links={links} onClick={closeMenu} />
      </ul>
    </div>
  );
};

export default MobileMenu;
