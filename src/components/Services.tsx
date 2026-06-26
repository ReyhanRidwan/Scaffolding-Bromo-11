import { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { SERVICES, INVENTORY_ITEMS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function Services() {
  const [activeTab, setActiveTab] = useState<'packages' | 'components'>('packages');

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="layanan" className="py-24 bg-gradient-to-b from-brand-dark to-[#0f0f12] relative border-t border-zinc-900">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Layanan Kami
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Solusi Penyewaan Scaffolding <span className="text-brand-orange-light">Terlengkap</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Dari penyewaan unit harian fleksibel hingga pasokan proyek berskala besar dengan ribuan frame, kami menyediakan solusi scaffolding berkualitas tinggi beserta logistik pengantaran terintegrasi.
          </p>

          {/* Toggle Tabs */}
          <div className="inline-flex p-1.5 rounded-xl bg-brand-gray border border-zinc-800/80 mt-10">
            <button
              onClick={() => setActiveTab('packages')}
              className={`px-5 py-2.5 rounded-lg text-sm font-display font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === 'packages'
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/10'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/30'
              }`}
            >
              <LucideIcons.CalendarDays className="w-4 h-4" />
              Paket & Jasa Sewa
            </button>
            <button
              onClick={() => setActiveTab('components')}
              className={`px-5 py-2.5 rounded-lg text-sm font-display font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === 'components'
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/10'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/30'
              }`}
            >
              <LucideIcons.Box className="w-4 h-4" />
              Katalog Komponen Alat
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === 'packages' ? (
            <motion.div
              key="packages-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {SERVICES.map((srv, idx) => {
                const IconComponent = (LucideIcons as any)[srv.iconName] || LucideIcons.HelpCircle;

                return (
                  <div
                    key={srv.id}
                    className="flex flex-col h-full bg-brand-gray/30 border border-zinc-800/80 rounded-xl p-6 transition-all duration-300 hover:border-zinc-700 hover:bg-brand-gray/50 group hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-brand-orange-light shrink-0 mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-6 h-6 stroke-[1.5]" />
                    </div>

                    <h3 className="font-display font-bold text-xl text-white group-hover:text-brand-orange-light transition-colors duration-200">
                      {srv.title}
                    </h3>
                    
                    <p className="text-zinc-400 text-sm mt-3 leading-relaxed flex-grow">
                      {srv.description}
                    </p>

                    {/* Features checklist */}
                    <ul className="mt-6 pt-5 border-t border-zinc-900 space-y-2 text-xs text-zinc-300">
                      {srv.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2">
                          <LucideIcons.Check className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="components-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {INVENTORY_ITEMS.slice(0, 6).map((item, idx) => {
                const IconComponent = (LucideIcons as any)[item.iconName] || LucideIcons.HelpCircle;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col h-full bg-brand-gray/30 border border-zinc-800/80 rounded-xl p-6 transition-all duration-300 hover:border-zinc-700 hover:bg-brand-gray/50 group hover:-translate-y-1"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-brand-orange-light shrink-0 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                        <IconComponent className="w-6 h-6 stroke-[1.5]" />
                      </div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                        {item.status}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-white group-hover:text-brand-orange-light transition-colors duration-200">
                      {item.name}
                    </h3>
                    
                    <p className="text-zinc-400 text-sm mt-3 leading-relaxed flex-grow">
                      {item.description}
                    </p>

                    {/* Specifications */}
                    <div className="mt-6 pt-5 border-t border-zinc-900">
                      <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-2.5">Spesifikasi Standar</span>
                      <ul className="space-y-1.5 text-xs text-zinc-300">
                        {item.specs.slice(0, 3).map((spec, sIdx) => (
                          <li key={sIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Link to Booking Form */}
        <div className="text-center mt-14">
          <button
            id="services-get-quote-btn"
            onClick={() => handleScrollTo('#booking')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-bold text-white bg-brand-orange hover:bg-brand-orange-light transition-all duration-300 shadow-md shadow-brand-orange/10 transform hover:-translate-y-0.5 cursor-pointer"
          >
            Minta Penawaran Kustom Layanan
            <LucideIcons.ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
