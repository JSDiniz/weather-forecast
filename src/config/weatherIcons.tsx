import { Sun, CloudRain, CloudSnow, CloudLightning } from "lucide-react";
import React from "react";

export interface WeatherIconConfig {
  keywords: string[];
  icon: React.ReactNode;
}

export const weatherIcons: WeatherIconConfig[] = [
  {
    keywords: ["sol", "limpo"],
    icon: <Sun className="w-8 h-8 text-yellow-500" />,
  },
  {
    keywords: ["chuva", "chuv", "chov"],
    icon: <CloudRain className="w-8 h-8 text-blue-500" />,
  },
  {
    keywords: ["neve"],
    icon: <CloudSnow className="w-8 h-8 text-white" />,
  },
  {
    keywords: ["trovoada", "raio"],
    icon: <CloudLightning className="w-8 h-8 text-purple-500" />,
  },
];
