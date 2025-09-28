import { useEffect } from "react";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useCapitalsStore } from "../store/weatherStore";

function Home() {
  const { fetchCapitals, capitals } = useCapitalsStore();

  useEffect(() => {
    fetchCapitals();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
        <section className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-50 mb-2">
            Condições Atuais
          </h2>
          <p className="text-gray-200">
            Acompanhe a previsão do tempo nas principais capitais do Sudeste
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capitals.map((weather) => (
            <Card data={weather} key={weather.id} />
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
