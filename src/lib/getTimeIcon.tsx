import { weatherIcons } from "../config/weatherIcons";
import { normalizeString } from "./normalizeCityName";
import { getWeatherDescription } from "./weatherDescription";

export const getTimeIcon = (
  time: string,
  className = "w-8 h-8 text-gray-500"
) => {
  const description = getWeatherDescription(time.toLowerCase());
  const normalizedTime = normalizeString(description);

  const matchedIcon = weatherIcons.find((iconConfig) =>
    iconConfig.keywords.some((keyword) => normalizedTime.includes(keyword))
  );

  if (!matchedIcon) return null;

  const Icon = matchedIcon.icon;

  return <Icon className={className} />;
};
