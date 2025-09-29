import logo from "../assets/logo.png";

const Header = () => {
  return (
    <header className="shadow-lg">
      <section className="w-full max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-8 h-8" />
            <h1 className="font-semibold">Previsão do Tempo</h1>
          </div>
        </div>
      </section>
    </header>
  );
};

export default Header;
