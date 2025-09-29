import type { Capital } from "../types/weather";

export const weatherMockData: Capital[] = [
  {
    id: "244",
    nome: "São Paulo",
    uf: "SP",
    forecast: {
      atualizacao: "2025-01-20",
      nome: "São Paulo",
      uf: "SP",
      previsao: [
        { dia: "2025-01-20", tempo: "t", maxima: 28, minima: 19, iuv: 8 },
        { dia: "2025-01-21", tempo: "pc", maxima: 29, minima: 20, iuv: 7 },
        { dia: "2025-01-22", tempo: "ch", maxima: 27, minima: 18, iuv: 6 },
        { dia: "2025-01-23", tempo: "pn", maxima: 30, minima: 21, iuv: 8 },
      ],
    },
  },
  {
    id: "241",
    nome: "Rio de Janeiro",
    uf: "RJ",
    forecast: {
      atualizacao: "2025-01-20",
      nome: "Rio de Janeiro",
      uf: "RJ",
      previsao: [
        { dia: "2025-01-20", tempo: "ec", maxima: 32, minima: 23, iuv: 10 },
        { dia: "2025-01-21", tempo: "pn", maxima: 33, minima: 24, iuv: 9 },
        { dia: "2025-01-22", tempo: "ens", maxima: 31, minima: 22, iuv: 10 },
        { dia: "2025-01-23", tempo: "pc", maxima: 30, minima: 23, iuv: 8 },
      ],
    },
  },
  {
    id: "222",
    nome: "Belo Horizonte",
    uf: "MG",
    forecast: {
      atualizacao: "2025-01-20",
      nome: "Belo Horizonte",
      uf: "MG",
      previsao: [
        { dia: "2025-01-20", tempo: "ne", maxima: 26, minima: 18, iuv: 6 },
        { dia: "2025-01-21", tempo: "pc", maxima: 27, minima: 19, iuv: 5 },
        { dia: "2025-01-22", tempo: "ch", maxima: 25, minima: 17, iuv: 4 },
        { dia: "2025-01-23", tempo: "pn", maxima: 28, minima: 18, iuv: 6 },
      ],
    },
  },
  {
    id: "209",
    nome: "Vitória",
    uf: "ES",
    forecast: {
      atualizacao: "2025-01-20",
      nome: "Vitória",
      uf: "ES",
      previsao: [
        { dia: "2025-01-20", tempo: "c", maxima: 30, minima: 22, iuv: 9 },
        { dia: "2025-01-21", tempo: "pc", maxima: 31, minima: 23, iuv: 8 },
        { dia: "2025-01-22", tempo: "pn", maxima: 29, minima: 21, iuv: 9 },
        { dia: "2025-01-23", tempo: "ch", maxima: 28, minima: 22, iuv: 7 },
      ],
    },
  },
];
