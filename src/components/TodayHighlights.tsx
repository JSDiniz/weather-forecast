import { Cloud, MapPin, RefreshCw, Thermometer } from "lucide-react";
import { getAverageIuv } from "../lib/getAverageIuv";
import { getTimeIcon } from "../lib/getTimeIcon";
import { getGeneralCondition } from "../lib/getGeneralCondition";
import { useCapitalsStore } from "../store/weatherStore";
import { formatTime } from "../lib/dateUtils";

const TodayHighlights = () => {
  const { capitals } = useCapitalsStore();

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4">Destaques de Hoje</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white/10 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-300 mb-2">Temperatura Média</p>
          <Thermometer className="w-8 h-8 mx-auto mb-2 text-red-400" />
          <div className="text-lg font-bold">{getAverageIuv(capitals)}°C</div>
        </div>

        <div className="bg-white/10 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-300 mb-2">Condição Geral</p>

          <div className="flex justify-center">
            {getTimeIcon(getGeneralCondition(capitals)) ?? (
              <Cloud className="w-8 h-8 text-gray-500" />
            )}
          </div>
          <div className="text-xs">{getGeneralCondition(capitals)}</div>
        </div>

        <div className="bg-white/10 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-300 mb-2">Cidades</p>
          <MapPin className="w-8 h-8 mx-auto mb-2 text-purple-400" />
          <div className="text-lg font-bold">{capitals.length}</div>
        </div>

        <div className="bg-white/10 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-300 mb-2">Última Atualização</p>
          <RefreshCw className="w-8 h-8 mx-auto mb-2 text-blue-400" />
          <div className="text-xs">{formatTime(new Date())}</div>
        </div>
      </div>
    </div>
  );
};

export default TodayHighlights;
