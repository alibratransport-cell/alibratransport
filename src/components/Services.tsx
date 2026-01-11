import { Truck, Sparkles, Trash2, Package } from 'lucide-react';

const services = [
  {
    icon: Truck,
    title: 'Umzug',
    description: 'Professionelle Umzugsdienstleistungen für Privatpersonen und Unternehmen. Wir kümmern uns um jeden Aspekt Ihres Umzugs.',
    image: 'https://images.pexels.com/photos/7464230/pexels-photo-7464230.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Sparkles,
    title: 'Reinigung',
    description: 'Gründliche Endreinigung und professionelle Reinigungsservices für Wohnungen, Häuser und Büros nach dem Umzug.',
    image: 'https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Trash2,
    title: 'Entsorgung',
    description: 'Fachgerechte Entsorgung von Möbeln, Hausrat und anderen Gegenständen. Schnell, zuverlässig und umweltfreundlich.',
    image: 'https://images.pexels.com/photos/3935702/pexels-photo-3935702.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Package,
    title: '(Zwischen)Lagerung',
    description: 'Sichere Lagerlösung für Ihre Möbel und Gegenstände, falls Aus- und Einzugstermin nicht übereinstimmen.',
    image: 'https://images.pexels.com/photos/3761509/pexels-photo-3761509.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Unsere Dienstleistungen
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Vollständige Umzugslösungen für Privatpersonen und Unternehmen
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-slate-900/30"></div>
                </div>

                <div className="relative p-8 h-full flex flex-col justify-end min-h-[300px]">
                  <div className="mb-4">
                    <Icon className="w-12 h-12 text-emerald-400" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-200 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
