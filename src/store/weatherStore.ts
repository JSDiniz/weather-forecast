import { create } from "zustand";
import { getCityByName, getForecastByCityId } from "../services/api";
import type { Capital } from "../types/weather";

interface CapitalsState {
  capitals: Capital[];
  loading: boolean;
  error: string | null;
  fetchCapitals: () => Promise<void>;
}

const cityNames = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Vitória"];

export const useCapitalsStore = create<CapitalsState>((set) => ({
  capitals: [],
  loading: false,
  error: null,

  fetchCapitals: async () => {
    set({ loading: true, error: null });

    try {
      const requests = cityNames.map(async (cityName) => {
        const cityData = await getCityByName(cityName);
        const forecast = await getForecastByCityId(cityData.id);

        return {
          id: cityData.id,
          nome: cityData.nome,
          uf: cityData.uf,
          forecast,
        } as Capital;
      });

      const capitals = await Promise.all(requests);

      console.log("capitals: ", capitals);

      set({ capitals, loading: false });
    } catch (err: any) {
      set({
        error: err.message || "Error searching for capitals",
        loading: false,
      });
    }
  },
}));
