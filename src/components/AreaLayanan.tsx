import { MapPin, Navigation, Truck, Compass } from 'lucide-react';
import { AREAS } from '../data';
import { motion } from 'motion/react';

export default function AreaLayanan() {
  return (
    <section id="area-layanan" className="py-24 bg-[#0a0a0c] relative border-t border-zinc-900">
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left panel: Info and stats */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider">
              Radius Logistik
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight leading-tight">
              Melayani Pengiriman Langsung ke <span className="text-brand-orange-light">Lokasi Proyek</span> Anda
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Scaffolding Bromo 11 Surabaya melayani pengiriman langsung menggunakan armada logistik mandiri ke seluruh kota satelit utama di Jawa Timur. Kami menjamin material tiba dengan selamat, tertib, dan tepat waktu sesuai jadwal kerja kontraktor.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-brand-orange/10 flex items-center justify-center text-brand-orange-light shrink-0 mt-0.5">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Armada Truk Sendiri</h4>
                  <p className="text-xs text-zinc-500">Mulai dari mobil bak terbuka (Pick-up), truk engkel, hingga truk double CDD untuk volume besar.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-brand-orange/10 flex items-center justify-center text-brand-orange-light shrink-0 mt-0.5">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Pengiriman Terlacak</h4>
                  <p className="text-xs text-zinc-500">Kru logistik kami sangat berpengalaman dalam navigasi medan jalan proyek berat maupun sempit.</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-400 flex items-center gap-3">
              <Navigation className="w-5 h-5 text-brand-orange shrink-0 animate-bounce" />
              <span>Butuh pengiriman di luar area tersebut? Konsultasikan dengan admin untuk penyesuaian tarif ekspedisi khusus.</span>
            </div>
          </div>

          {/* Right panel: City list cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AREAS.map((area, idx) => (
                <motion.div
                  key={area.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="bg-brand-gray/30 border border-zinc-800 hover:border-brand-orange/40 hover:bg-brand-gray/50 rounded-xl p-5 transition-all duration-300 group flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:bg-brand-orange group-hover:text-white group-hover:border-brand-orange transition-all duration-300 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base text-white group-hover:text-brand-orange-light transition-colors">
                      {area.name}
                    </h3>
                    <p className="text-zinc-500 text-xs mt-1 leading-relaxed">
                      {area.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
