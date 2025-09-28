import { Cloud, RefreshCw, MapPin } from "lucide-react";
import { formatTime } from "../lib/dateUtils";

const Header = () => {
  return (
    <header className="shadow-lg">
      <section className="w-full max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Cloud className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">Previsão do Tempo</h1>
              <div className="flex items-center gap-2 text-blue-100 text-sm">
                <MapPin className="w-4 h-4" />
                <span>Capitais do Sudeste</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right text-sm text-blue-100">
              <p>Última atualização:</p>
              <p>{formatTime(new Date())}</p>
            </div>

            <button
              onClick={() => {}}
              className="flex items-center gap-2 px-4 py-2 rounded-lg  bg-white/20 hover:bg-white/30 disabled:bg-white/10  transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed "
            >
              <RefreshCw className={`w-4 h-4`} />
              <span className="hidden sm:inline">
                {true ? "Atualizando..." : "Atualizar"}
              </span>
            </button>
          </div>
        </div>
      </section>
    </header>
  );
};

export default Header;
