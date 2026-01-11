import { ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-[url('/pexels-photo-7938597.jpg')] bg-cover bg-center opacity-40"></div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tight drop-shadow-lg" style={{textShadow: '0 4px 12px rgba(0, 0, 0, 0.6)'}}>
          Alibra Transport
        </h1>
        <p className="text-xl md:text-2xl text-white mb-12 font-semibold drop-shadow-md" style={{textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)'}}>
          Umzug · Reinigung · Entsorgung · Lagerung
        </p>
        <button
          onClick={scrollToServices}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition-all transform hover:scale-105 shadow-xl"
        >
          Unsere Dienstleistungen
        </button>
      </div>

      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
        aria-label="Scroll to services"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
}
