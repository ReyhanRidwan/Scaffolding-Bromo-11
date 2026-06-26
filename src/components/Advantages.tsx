import * as LucideIcons from 'lucide-react';
import { ADVANTAGES } from '../data';
import { motion } from 'motion/react';

export default function Advantages() {
  return (
    <section id="keunggulan" className="py-24 bg-brand-dark border-t border-zinc-900 relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Mengapa Memilih Kami?
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Keunggulan Layanan <span className="text-brand-orange-light">Bromo 11</span> Surabaya
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Kami berkomitmen memberikan kenyamanan, keamanan tertinggi, dan pelayanan distribusi terbaik untuk mendukung kelancaran proyek konstruksi Anda di Jawa Timur.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADVANTAGES.map((adv, idx) => {
            // Dynamically resolve icon component
            const IconComponent = (LucideIcons as any)[adv.iconName] || LucideIcons.HelpCircle;

            return (
              <motion.div
                key={adv.id}
                id={`adv-card-${idx}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative rounded-xl border border-zinc-800/60 bg-brand-gray/30 p-6 transition-all duration-300 hover:border-brand-orange/30 hover:bg-brand-gray/50 hover:shadow-xl hover:shadow-brand-orange/[0.02]"
              >
                {/* Accent border glow */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-orange/0 to-transparent group-hover:via-brand-orange/50 transition-all duration-500 rounded-t-xl" />
                
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-brand-orange transition-all duration-300 group-hover:bg-brand-orange group-hover:text-white group-hover:border-brand-orange shadow-inner group-hover:scale-105">
                  <IconComponent className="w-6 h-6 stroke-[2]" />
                </div>

                <h3 className="font-display font-bold text-lg text-white mt-5 group-hover:text-brand-orange-light transition-colors duration-200">
                  {adv.title}
                </h3>
                
                <p className="text-zinc-400 mt-2.5 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors duration-200">
                  {adv.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Trust Bar */}
        <div className="mt-16 p-6 rounded-xl bg-brand-gray/20 border border-zinc-800/40 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
              <LucideIcons.ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Lolos Uji Beban & Sertifikasi K3</h4>
              <p className="text-xs text-zinc-500">Seluruh material lulus uji kekuatan tekan dan tarik untuk keamanan beban pekerja & barang.</p>
            </div>
          </div>
          <a
            id="adv-cta-btn"
            href="#booking"
            className="px-5 py-2.5 rounded-lg text-xs font-display font-bold text-white bg-zinc-900 border border-zinc-800 hover:border-brand-orange hover:bg-brand-orange transition-all duration-300 whitespace-nowrap"
          >
            Hubungi Konsultan K3 Kami
          </a>
        </div>

      </div>
    </section>
  );
}
