import RightAside from "@/layouts/Home/RightAside";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import Header from "../shared/Header";

const NewsDetailsSkeleton = () => {
  return (
    <div className="rounded border border-gray-200 bg-white p-4">
      {/* Image */}
      <div className="h-[420px] w-full rounded bg-gray-200 animate-pulse" />

      {/* Meta */}
      <div className="mt-5 flex gap-3">
        <div className="h-4 w-40 rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-24 rounded bg-gray-200 animate-pulse" />
      </div>

      {/* Title */}
      <div className="mt-6 space-y-3">
        <div className="h-8 w-full rounded bg-gray-200 animate-pulse" />
        <div className="h-8 w-3/4 rounded bg-gray-200 animate-pulse" />
      </div>

      {/* Paragraph */}
      <div className="mt-6 space-y-3">
        <div className="h-4 w-full rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-full rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-5/6 rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-full rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-4/6 rounded bg-gray-200 animate-pulse" />
      </div>

      {/* Button */}
      <div className="mt-8 h-12 w-52 rounded bg-gray-200 animate-pulse" />
    </div>
  );
};

const NewsDetailsCard = ({ findNews, loading }) => {
  const { title, details, image_url, author, tags } = findNews || {};

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mx-auto max-w-[1140px] px-3">
      <Header />

      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Content */}
        <aside className="lg:col-span-9">
          {loading ? (
            <NewsDetailsSkeleton />
          ) : (
            <div className="rounded border border-gray-200 bg-white p-4">
              {/* Image */}
              <img
                src={image_url}
                alt={title}
                className="h-[420px] w-full rounded object-cover"
              />

              {/* Meta */}
              <div className="mt-5 text-sm leading-7 text-gray-500">
                <span>
                  {new Date(author?.published_date).toLocaleDateString(
                    "en-US",
                    {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    },
                  )}
                </span>

                <span className="mx-2">|</span>

                {tags?.map((tag, index) => (
                  <span key={index}>
                    Tag Cloud Tags: {tag}
                    {index !== tags.length - 1 && ", "}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="mt-4 text-[34px] font-extrabold leading-[50px] text-[#403F3F]">
                {title}
              </h1>

              {/* Description */}
              <div className="mt-5 space-y-6 text-[16px] leading-8 text-[#706F6F]">
                <p>{details}</p>

                <p>{details}</p>
              </div>

              {/* Button */}
              <button
                onClick={() => {
                  navigate(-1);

                  setTimeout(() => {
                    const savedPosition =
                      sessionStorage.getItem("newsScrollPosition");

                    if (savedPosition) {
                      window.scrollTo(0, parseInt(savedPosition));
                    }
                  }, 50);
                }}
                className="mt-8 flex cursor-pointer items-center gap-2 bg-[#D72050] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b91c46]"
              >
                ← All news in this category
              </button>
            </div>
          )}
        </aside>

        {/* Right Aside */}
        <aside className="lg:col-span-3">
          <RightAside />
        </aside>
      </section>
    </div>
  );
};

export default NewsDetailsCard;
