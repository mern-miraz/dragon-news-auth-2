import { useCategories } from "@/hooks/useCategories";
import Categories from "../../components/category/Categories";

const LeftAside = () => {
  const { data: categories = [], isLoading } = useCategories();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return <Categories categories={categories} />;
};

export default LeftAside;
