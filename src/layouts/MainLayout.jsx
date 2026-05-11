import ScrollToTop from "@/components/shared/ScrollToTop";
import { Outlet } from "react-router";
import LatestNews from "../components/latestNews/LatestNews";
import Header from "../components/shared/Header";
import Navbar from "../components/shared/Navbar";
import LeftAside from "./Home/LeftAside";
import RightAside from "./Home/RightAside";

const MainLayout = () => {
  return (
    <>
      <ScrollToTop />
      <div className="max-w-[1140px] mx-auto px-3">
        {/* HEADER */}
        <Header />

        {/* LATEST NEWS TICKER */}
        <LatestNews />

        {/* NAVBAR */}
        <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md">
          <Navbar />
        </div>

        {/* MAIN LAYOUT */}
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-24 space-y-4">
              <LeftAside />
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <main className="lg:col-span-6 col-span-1 min-h-screen">
            <Outlet />
          </main>

          {/* RIGHT SIDEBAR */}
          <aside className="lg:col-span-3 hidden lg:block">
            <div className="sticky top-24 space-y-4">
              <RightAside />
            </div>
          </aside>
        </section>
      </div>
    </>
  );
};

export default MainLayout;
