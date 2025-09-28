import { weatherIcons } from "../config/weatherIcons";
import { normalizeString } from "./normalizeCityName";
import { getWeatherDescription } from "./weatherDescription";

export const getTimeIcon = (time: string) => {
  const description = getWeatherDescription(time.toLowerCase());
  const normalizedTime = normalizeString(description);

  const matchedIcon = weatherIcons.find((iconConfig) =>
    iconConfig.keywords.some((keyword) => normalizedTime.includes(keyword))
  );

  return matchedIcon?.icon ?? null;
};
