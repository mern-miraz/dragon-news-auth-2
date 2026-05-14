import { useNews } from "@/hooks/useNews ";
import { useParams } from "react-router";
import NewsDetailsCard from "./NewsDetailsCard";

const NewsDetails = () => {
  const { id } = useParams();

  const { data: news = [], isLoading, isError } = useNews();

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <h2>Error loading news</h2>;
  }

  const findNews = news.find((singleNews) => singleNews.id === id);

  if (!findNews) {
    return <h2>News not found</h2>;
  }

  return (
    <div>
      <NewsDetailsCard findNews={findNews} />
    </div>
  );
};

export default NewsDetails;
