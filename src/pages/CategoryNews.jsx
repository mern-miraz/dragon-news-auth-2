import NewsCard from "@/components/news/NewsCard";
import { useNews } from "@/hooks/useNews ";

import { useState } from "react";
import { useParams } from "react-router";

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

  if (isLoading) {
    return (
      <div className="flex h-40 items-center justify-center">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  if (isError) {
    return <p>Failed to load news</p>;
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
