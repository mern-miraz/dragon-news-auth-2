import { Button } from "@/components/ui/button";

const SocialButton = ({ icon: Icon, text, onClick }) => {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className="
        w-full
        py-2
        border
        rounded-sm
        hover:bg-base-200
        cursor-pointer
        font-normal
        text-lg
        hover:text-white
        flex
        items-center
        justify-center
        gap-2
      "
    >
      <Icon className="size-4" />
      {text}
    </Button>
  );
};

export default SocialButton;
