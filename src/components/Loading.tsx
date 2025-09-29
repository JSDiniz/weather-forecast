import { Cloud } from "lucide-react";

const Loading = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12">
      <Cloud className="w-12 h-12 text-white animate-bounce mb-4" />

      <p className="text-gray-100 text-lg">Carregando previsões do tempo...</p>
      <div className="mt-4 flex space-x-1">
        <div className="w-2 h-2 bg-gray-200 rounded-full animate-pulse"></div>
        <div
          className="w-2 h-2 bg-gray-200 rounded-full animate-pulse"
          style={{ animationDelay: "0.1s" }}
        ></div>
        <div
          className="w-2 h-2 bg-gray-200 rounded-full animate-pulse"
          style={{ animationDelay: "0.2s" }}
        ></div>
      </div>
    </div>
  );
};

export default Loading;
