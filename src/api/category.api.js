export const fetchCategories = async () => {
  const res = await fetch("/categories.json");

  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }

  return res.json();
};
