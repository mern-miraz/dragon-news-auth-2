import { Outlet } from "react-router";
import LeftAside from "./Home/LeftAside";
import RightAside from "./Home/RightAside";

const NewsLayout = () => {
  return (
    <section className="grid grid-cols-12 gap-6 mt-6">
      <aside className="col-span-3">
        <LeftAside />
      </aside>

      <main className="col-span-6">
        <Outlet />
      </main>

      <aside className="col-span-3">
        <RightAside />
      </aside>
    </section>
  );
};

export default NewsLayout;
