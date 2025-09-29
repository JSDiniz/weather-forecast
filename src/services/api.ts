import axios from "axios";
import { XMLParser } from "fast-xml-parser";
import { normalizeCityName } from "../lib/normalizeCityName";

const parser = new XMLParser();

export async function getCityByName(cityName: string) {
  const res = await axios.get(
    `/api-inpe/XML/listaCidades?city=${normalizeCityName(cityName)}`
  );

  const parsed = parser.parse(res.data);

  const cityData = Array.isArray(parsed.cidades.cidade)
    ? parsed.cidades.cidade[0]
    : parsed.cidades.cidade;

  return cityData;
}

export async function getForecastByCityId(cityId: string) {
  const res = await axios.get(
    `/api-inpe/XML/cidade/7dias/${cityId}/previsao.xml`
  );
  const parsed = parser.parse(res.data);

  return parsed.cidade;
}

export async function getWaveConditions(cityId: number, day: number = 0) {
  const response = await axios.get(
    `/api-inpe/XML/cidade/${cityId}/dia/${day}/ondas.xml`
  );
  const parsed = parser.parse(response.data);
  return parsed;
}
