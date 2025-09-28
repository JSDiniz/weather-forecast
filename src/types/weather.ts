export interface ForecastDay {
  dia: string; // data no formato "YYYY-MM-DD"
  tempo: string; // código do tempo, ex: "pn"
  maxima: number; // temperatura máxima
  minima: number; // temperatura mínima
  iuv: number; // índice UV
}

export interface Forecast {
  atualizacao: string; // data da última atualização
  nome: string; // nome da cidade
  uf: string; // estado
  previsao: ForecastDay[]; // array com os dias de previsão
}

// Define a interface de uma capital (já com previsão)
export interface Capital {
  id: string;
  nome: string;
  uf: string;
  forecast: Forecast;
}
