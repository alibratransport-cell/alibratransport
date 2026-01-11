import { MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Standort</h3>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 mt-1 text-emerald-400" />
              <p>Bern, Schweiz</p>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Kontakt</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-400" />
                <p>+41 31 XXX XX XX</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-400" />
                <p>info@beispiel.ch</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Dienstleistungen</h3>
            <ul className="space-y-2">
              <li>Umzug</li>
              <li>Reinigung</li>
              <li>Entsorgung</li>
              <li>(Zwischen)Lagerung</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
