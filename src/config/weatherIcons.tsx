import { Sun, CloudRain, CloudSnow, CloudLightning } from "lucide-react";
import React from "react";

export interface WeatherIconConfig {
  keywords: string[];
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export const weatherIcons: WeatherIconConfig[] = [
  {
    keywords: ["sol", "limpo"],
    icon: Sun,
  },
  {
    keywords: ["chuva", "chuv", "chov"],
    icon: CloudRain,
  },
  {
    keywords: ["neve"],
    icon: CloudSnow,
  },
  {
    keywords: ["trovoada", "raio"],
    icon: CloudLightning,
  },
];
