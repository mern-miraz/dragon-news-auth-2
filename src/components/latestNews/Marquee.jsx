const items = [
  { text: "Breaking News", link: "/news" },
  { text: "React Job Portal", link: "/jobs" },
  { text: "Tailwind CSS", link: "/tailwind" },
  { text: "Firebase Auth", link: "/auth" },
  { text: "Latest Updates", link: "/updates" },
];

const Marquee = () => {
  return (
    <div className="overflow-hidden w-full relative">
      {/* fade left */}
      {/* <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-base-500 to-transparent z-10" /> */}

      {/* fade right */}
      {/* <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-base-500 to-transparent z-10" /> */}

      <div className="marquee gap-20">
        {[...items, ...items].map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="whitespace-nowrap font-semibold text-lg text-base-300  transition"
          >
            {item.text}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
