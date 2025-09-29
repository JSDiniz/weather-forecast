import { Cloud, MapPin, RefreshCw } from "lucide-react";
import { useCapitalsStore } from "../store/weatherStore";
import { getTimeIcon } from "../lib/getTimeIcon";
import { getGeneralCondition } from "../lib/getGeneralCondition";
import { getAverageIuv } from "../lib/getAverageIuv";
import { formatTime } from "../lib/dateUtils";

const TodayWeatherCard = () => {
  const { fetchRefreshCapitals, capitals, isRefreshing } = useCapitalsStore();

  const handleRefresh = () => {
    fetchRefreshCapitals();
  };

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="relative">
          <button
            onClick={() => {}}
            className="flex items-center gap-2 bg-purple-600 px-4 py-2 rounded-full text-sm "
          >
            <MapPin className="w-4 h-4" />
            <span>Sudeste</span>
          </button>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 disabled:bg-white/5 px-4 py-2 rounded-lg transition-colors duration-200 disabled:cursor-not-allowed cursor-pointer"
        >
          <RefreshCw
            className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
          />
          <span className="text-sm">
            {isRefreshing ? "Atualizando..." : "Atualizar"}
          </span>
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-light mb-2">Hoje</h1>
          <p className="text-gray-300 text-lg">
            {new Date().toLocaleDateString("pt-BR", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </p>
          <p className="text-gray-300 text-lg">{formatTime(new Date())}</p>
        </div>

        <div className="text-center">
          {getTimeIcon(
            getGeneralCondition(capitals),
            "w-24 h-24 text-red-500"
          ) ?? <Cloud className="w-24 h-24 text-gray-500" />}

          <div className="mt-4">
            <div className="text-6xl font-light mb-2">
              {getAverageIuv(capitals)} °C
            </div>
            <p className="text-gray-300">Temperatura média</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodayWeatherCard;
