import type { WeatherData } from "../types/weather";

export const weatherMockData: WeatherData[] = [
  {
    city: "São Paulo",
    date: "2025-01-20",
    min: 19,
    max: 28,
    description: "Parcialmente nublado",
    uv: "8",
    iuv: "Alto",
  },
  {
    city: "Rio de Janeiro",
    date: "2025-01-20",
    min: 23,
    max: 32,
    description: "Ensolarado",
    uv: "10",
    iuv: "Muito Alto",
  },
  {
    city: "Belo Horizonte",
    date: "2025-01-20",
    min: 18,
    max: 26,
    description: "Chuvas esparsas",
    uv: "6",
    iuv: "Moderado",
  },
  {
    city: "Vitória",
    date: "2025-01-20",
    min: 22,
    max: 30,
    description: "Parcialmente nublado",
    uv: "9",
    iuv: "Alto",
  },
];
