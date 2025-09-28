import { weatherIcons } from "../config/weatherIcons";

export const getWeatherIcon = (desc: string) => {
  const description = desc.toLowerCase();

  const matchedIcon = weatherIcons.find((iconConfig) =>
    iconConfig.keywords.some((keyword) => description.includes(keyword))
  );

  return matchedIcon?.icon ?? null;
};
