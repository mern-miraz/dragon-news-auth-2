import Marquee from "./Marquee";

const LatestNews = () => {
  return (
    <div className="p-4 bg-base-500 flex items-center gap-5">
      <div className="flex">
        <button className="bg-secondary-custom py-2 px-8 text-white font-medium text-title leading-8 rounded-br-full rounded-tl-full">
          Latest
        </button>
      </div>

      <div className="flex overflow-hidden">
        <Marquee />
      </div>
    </div>
  );
};

export default LatestNews;
