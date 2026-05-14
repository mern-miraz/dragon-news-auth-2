import classroom from "../../assets/class.png";
import playground from "../../assets/playground.png";
import swimming from "../../assets/swimming.png";

const Qzone = () => {
  return (
    <div className="bg-gray-100 p-4 mt-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Q-Zone</h2>

      <div className="space-y-6">
        {/* Swimming */}
        <div className="bg-white p-3 shadow-sm rotate-[-2deg]">
          <img src={swimming} alt="Swimming" className="w-full object-cover" />
          <p className="text-center font-medium mt-2">Swimming</p>
        </div>

        {/* Class */}
        <div className="bg-white p-3 shadow-sm rotate-[2deg]">
          <img src={classroom} alt="Class" className="w-full object-cover" />
          <p className="text-center font-medium mt-2">Class</p>
        </div>

        {/* Playground */}
        <div className="bg-white p-3 shadow-sm rotate-[-2deg]">
          <img
            src={playground}
            alt="Playground"
            className="w-full object-cover"
          />
          <p className="text-center font-medium mt-2">Play Ground</p>
        </div>
      </div>
    </div>
  );
};

export default Qzone;
