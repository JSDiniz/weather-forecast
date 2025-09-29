export interface ForecastDay {
  dia: string;
  tempo: string;
  maxima: number;
  minima: number;
  iuv: number;
}

export interface WavePeriod {
  dia: string;
  agitacao: string;
  altura: number | string;
  direcao: string;
  vento: number | string;
  vento_dir: string;
}

export interface WaveConditions {
  manha: WavePeriod;
  tarde: WavePeriod;
  noite: WavePeriod;
}

export interface Forecast {
  atualizacao: string;
  nome: string;
  uf: string;
  previsao: ForecastDay[];
  ondas?: WaveConditions;
}

export interface Capital {
  id: string;
  nome: string;
  uf: string;
  forecast: Forecast;
}
