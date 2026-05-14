import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router";

const FindUs = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Find Us On</h2>

      <div className="border rounded-md overflow-hidden bg-white">
        <Link className="flex items-center gap-3 px-4 py-4 border-b text-gray-600 hover:bg-gray-50 transition">
          <FaFacebook className="w-5 h-5 text-blue-600" />
          Facebook
        </Link>

        <Link className="flex items-center gap-3 px-4 py-4 border-b text-gray-600 hover:bg-gray-50 transition">
          <FaTwitter className="w-5 h-5 text-sky-500" />
          Twitter
        </Link>

        <Link className="flex items-center gap-3 px-4 py-4 text-gray-600 hover:bg-gray-50 transition">
          <FaInstagram className="w-5 h-5 text-pink-500" />
          Instagram
        </Link>
      </div>
    </div>
  );
};

export default FindUs;
