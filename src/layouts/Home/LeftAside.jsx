import { useCategories } from "@/hooks/useCategories";
import Categories from "../../components/category/Categories";

const CategorySkeleton = () => {
  return (
    <div className="space-y-3">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="h-10 w-full rounded-xl bg-gray-200 animate-pulse"
        />
      ))}
    </div>
  );
};

const LeftAside = () => {
  const { data: categories = [], isLoading } = useCategories();

  if (isLoading) {
    return <CategorySkeleton />;
  }

  return <Categories categories={categories} />;
};

export default LeftAside;
