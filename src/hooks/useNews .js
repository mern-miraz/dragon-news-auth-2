import { fetchNews } from "@/api/news.api";
import { useQuery } from "@tanstack/react-query";

export const useNews = () => {
  return useQuery({
    queryKey: ["news"],
    queryFn: fetchNews,
    staleTime: 5 * 60 * 1000,
  });
};
