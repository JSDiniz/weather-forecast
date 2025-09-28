import type { Capital } from "../types/weather";

export const getAverageIuv = (capitals: Capital[]) => {
  if (capitals.length === 0) return 0;

  const total = capitals.reduce(
    (sum, forecast) => sum + forecast.forecast.previsao[0].iuv,
    0
  );

  return Math.round(total / capitals.length);
};
