import { useEffect } from "react";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useCapitalsStore } from "../store/weatherStore";
import Loading from "../components/Loading";
import TodayHighlights from "../components/TodayHighlights";
import RegionInfo from "../components/RegionInfo";
import TodayWeatherCard from "../components/TodayWeatherCard";

function Home() {
  const { fetchCapitals, capitals, loading } = useCapitalsStore();

  useEffect(() => {
    fetchCapitals();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <Header />
      {loading ? (
        <Loading />
      ) : (
        <div className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
          <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <section className="lg:col-span-2 space-y-6">
              <TodayWeatherCard />

              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {capitals.map((weather) => (
                  <Card data={weather} key={weather.id} />
                ))}
              </section>
            </section>

            <section className="space-y-6">
              <TodayHighlights />
              <RegionInfo />
            </section>
          </main>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Home;
