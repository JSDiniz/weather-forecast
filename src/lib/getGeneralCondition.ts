import type { Capital } from "../types/weather";

export const getGeneralCondition = (capitals: Capital[]) => {
  if (capitals.length === 0) return "Carregando...";
  const conditions = capitals.map((data) => data.forecast.previsao[0].tempo);

  const mostCommon = conditions.reduce(
    (mostFrequentCondition, currentCondition, index, arr) =>
      arr.filter((condition) => condition === mostFrequentCondition).length >=
      arr.filter((condition) => condition === currentCondition).length
        ? mostFrequentCondition
        : currentCondition
  );

  return mostCommon;
};
