import Category from "./Category";

const Categories = ({ categories }) => {
  return (
    <div>
      <h2 className="font-semibold text-title leading-7.5 text-base-300">
        All Category ({categories?.length})
      </h2>

      <div className="mt-5 grid grid-cols-1">
        {categories?.map((category) => (
          <Category key={category?.id} category={category} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
