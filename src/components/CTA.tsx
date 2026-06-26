import React from 'react';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function CTA() {
  const handleScrollToBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#booking');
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
    <section id="cta-banner" className="relative py-28 overflow-hidden bg-brand-dark">
      {/* Background Image with heavy industrial tint overlay */}
      <div className="absolute inset-0 z-0">
        <img
          id="cta-bg-img"
          src="/images/scaffolding_cta.jpg"
          alt="Konstruksi Profesional Indonesia"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-25 filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/90 to-brand-dark/60" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/20 border border-brand-orange/30 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Solusi Mutu & Safety Terbaik di Surabaya</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white tracking-tight"
        >
          Butuh Scaffolding Untuk Proyek Anda?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-zinc-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
        >
          Pastikan keselamatan kerja tim dan kelancaran jadwal konstruksi dengan menyewa perancah berkualitas SNI, aman, kokoh, dan bersih di Bromo 11. Dapatkan kalkulasi unit & penawaran hemat dalam 5 menit.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-4"
        >
          <a
            id="cta-whatsapp-btn"
            href="#booking"
            onClick={handleScrollToBooking}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-display font-bold text-sm sm:text-base text-white bg-brand-orange hover:bg-brand-orange-light shadow-xl shadow-brand-orange/20 hover:shadow-brand-orange/40 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer tracking-wider uppercase"
          >
            <Phone className="w-5 h-5 text-white" />
            <span>Chat WhatsApp Sekarang</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </a>
        </motion.div>

        {/* Quick assurance info */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-10 border-t border-zinc-800/60 text-xs text-zinc-400 font-medium">
          <div className="space-y-1">
            <span className="text-white font-bold block">Tanpa Karat Tebal</span>
            <span className="text-[10px] text-zinc-500">Pipa dicuci berkala</span>
          </div>
          <div className="space-y-1">
            <span className="text-white font-bold block">Baja Tebal SNI</span>
            <span className="text-[10px] text-zinc-500">Pipa hitam SNI</span>
          </div>
          <div className="space-y-1">
            <span className="text-white font-bold block">Sewa Fleksibel</span>
            <span className="text-[10px] text-zinc-500">Harian, Mingguan, Bulanan</span>
          </div>
          <div className="space-y-1">
            <span className="text-white font-bold block">Kirim Cepat</span>
            <span className="text-[10px] text-zinc-500">Armada logistik siap sedia</span>
          </div>
        </div>

      </div>
    </section>
  );
}
