import NewsCard from "@/components/news/NewsCard";
import { useNews } from "@/hooks/useNews ";

import { useState } from "react";
import { useParams } from "react-router";

// 🔥 Inline Skeleton (no extra file needed)
const NewsCardSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gray-200 animate-pulse" />
          <div className="space-y-2">
            <div className="h-3 w-24 rounded bg-gray-200 animate-pulse" />
            <div className="h-3 w-32 rounded bg-gray-200 animate-pulse" />
          </div>
        </div>

        <div className="flex gap-2">
          <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse" />
          <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse" />
        </div>
      </div>

      {/* Image */}
      <div className="h-[240px] w-full bg-gray-200 animate-pulse" />

      {/* Content */}
      <div className="space-y-3 p-4">
        <div className="h-5 w-full rounded bg-gray-200 animate-pulse" />
        <div className="h-5 w-3/4 rounded bg-gray-200 animate-pulse" />

        <div className="space-y-2">
          <div className="h-3 w-full rounded bg-gray-200 animate-pulse" />
          <div className="h-3 w-full rounded bg-gray-200 animate-pulse" />
          <div className="h-3 w-5/6 rounded bg-gray-200 animate-pulse" />
        </div>

        <div className="h-4 w-24 rounded bg-gray-200 animate-pulse" />

        <div className="flex gap-2">
          <div className="h-6 w-16 rounded-full bg-gray-200 animate-pulse" />
          <div className="h-6 w-20 rounded-full bg-gray-200 animate-pulse" />
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between border-t p-4">
        <div className="h-4 w-24 rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-16 rounded bg-gray-200 animate-pulse" />
      </div>
    </div>
  );
};

const CategoryNews = () => {
  const { id } = useParams();
  const categoryId = Number(id);

  const { data: news = [], isLoading, isError } = useNews();

  const [visibleCount, setVisibleCount] = useState(6);

  // 🔥 filter logic
  const filteredNews = (() => {
    if (categoryId === 0) return news;

    if (categoryId === 1) {
      return news.filter((n) => n?.others?.is_today_pick);
    }

    return news.filter((n) => Number(n?.category_id) === categoryId);
  })();

  // 🔥 show only first N items
  const visibleNews = filteredNews.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const handleSeeLess = () => {
    setVisibleCount(6);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // 🔥 LOADING STATE (modern skeleton UI)
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <NewsCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // 🔥 ERROR STATE
  if (isError) {
    return <p className="text-center text-red-500">Failed to load news</p>;
  }

  return (
    <div className="space-y-6">
      {/* Grid */}
      <div className="grid grid-cols-1 gap-6">
        {visibleNews.map((news) => (
          <NewsCard key={news?.id} news={news} />
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-3">
        {/* Load More */}
        {visibleCount < filteredNews.length && (
          <button
            onClick={handleLoadMore}
            className="rounded-md bg-primary px-6 py-2 text-white transition hover:opacity-90"
          >
            Load More
          </button>
        )}

        {/* See Less */}
        {visibleCount > 6 && (
          <button
            onClick={handleSeeLess}
            className="rounded-md border px-6 py-2 transition hover:bg-muted"
          >
            See Less
          </button>
        )}
      </div>
    </div>
  );
};

export default CategoryNews;
