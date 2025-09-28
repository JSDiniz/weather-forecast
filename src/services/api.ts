import axios from "axios";

export const api = axios.create({
  baseURL: "https://servicos.cptec.inpe.br",
  timeout: 10000,
});
