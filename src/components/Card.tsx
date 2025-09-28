import { Cloud, Eye, Thermometer } from "lucide-react";
import { formatDate } from "../lib/formatDate";

const Card = () => {
  return (
    <div
      onClick={() => {}}
      className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-6 w-full max-w-sm mx-auto hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 cursor-pointer"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white">city</h3>
        <Cloud />
      </div>

      <p className="text-sm text-gray-100 mb-4">
        {formatDate(new Date().toString())}
      </p>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-red-500" />
          <span className="text-sm text-gray-100">
            Min: <span className="font-semibold text-blue-500">12°C</span> |
            Max: <span className="font-semibold text-red-500">28°C</span>
          </span>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg">
          <p className="text-sm font-medium text-gray-700">description</p>
        </div>

        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-purple-500" />
          <span className="text-xs text-gray-100">
            UV: <span className="font-semibold">uv</span>
            <span className={`ml-1 font-semibold`}>iuv</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
