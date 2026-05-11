export const fetchNews = async () => {
  const res = await fetch("/news.json");

  if (!res.ok) {
    throw new Error("Failed to fetch news");
  }

  return res.json();
};
