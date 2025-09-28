import { useCapitalsStore } from "../store/weatherStore";

const RegionInfo = () => {
  const { capitals } = useCapitalsStore();

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Informações da Região</h3>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Região Sudeste</p>
            <p className="text-sm text-gray-400">Brasil</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold">{capitals?.length}</span>
            <p className="text-sm text-gray-400">Capitais</p>
          </div>
        </div>

        {capitals.length > 0 && (
          <div className="pt-4 border-t border-white/20">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Temperatura mais alta:</span>
              <span className="font-bold text-red-400">
                {Math.max(
                  ...capitals.map(
                    (forecast) => forecast.forecast.previsao[0].maxima
                  )
                )}
                °C
              </span>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-gray-300">Temperatura mais baixa:</span>
              <span className="font-bold text-blue-400">
                {Math.min(
                  ...capitals.map(
                    (forecast) => forecast.forecast.previsao[0].minima
                  )
                )}
                °C
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegionInfo;
