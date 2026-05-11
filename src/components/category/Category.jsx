import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NavLink } from "react-router";

const Category = ({ category }) => {
  const { name, id } = category;

  return (
    <div className="py-1">
      <NavLink
        to={`/category/${id}`}
        className={({ isActive }) => cn("block", isActive && "w-full")}
      >
        {({ isActive }) => (
          <Button
            className={cn(
              "cursor-pointer w-full justify-start",
              isActive && "bg-primary text-primary-foreground hover:bg-primary",
            )}
            variant={isActive ? "default" : "outline"}
          >
            {name}
          </Button>
        )}
      </NavLink>
    </div>
  );
};

export default Category;
