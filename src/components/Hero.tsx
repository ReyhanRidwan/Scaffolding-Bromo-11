import { Phone, CheckCircle2, TrendingUp, Anchor } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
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
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-gradient-to-b from-[#0e0e11] via-brand-dark to-brand-dark">
      {/* Visual highlights and grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-brand-orange-light/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider shadow-inner"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Rental Perancah / Steger Besi Premium</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-none"
            >
              Sewa Scaffolding <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-500">
                Profesional
              </span> di Surabaya
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-zinc-400 text-base sm:text-lg max-w-2xl leading-relaxed"
            >
              Melayani sewa scaffolding berkualitas untuk proyek rumah, gedung, gudang, renovasi, pengecatan, plafon, hingga proyek konstruksi skala besar. Tersedia stok banyak, harga kompetitif, dan siap kirim langsung ke lokasi proyek Anda.
            </motion.p>

            {/* Key benefits list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 pt-2 text-sm text-zinc-300 font-medium"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span>Baja Galvanis Kokoh</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span>Siap Kirim 24 Jam</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span>Melayani Jatim</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0" />
                <span>Kondisi Bersih Presisi</span>
              </div>
            </motion.div>

            {/* CTA Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                id="hero-check-stock-btn"
                onClick={() => handleScrollTo('#stok')}
                className="px-8 py-4 rounded-xl font-display font-bold text-white bg-brand-orange hover:bg-brand-orange-light shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/50 transition-all duration-300 text-center transform hover:-translate-y-0.5 cursor-pointer"
              >
                Cek Ketersediaan Stok
              </button>
              
              <button
                id="hero-whatsapp-btn"
                onClick={() => handleScrollTo('#booking')}
                className="px-8 py-4 rounded-xl font-display font-bold text-zinc-100 hover:text-white border border-zinc-800 hover:border-zinc-700 bg-brand-gray/60 hover:bg-brand-gray-light transition-all duration-300 text-center flex items-center justify-center gap-3 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Phone className="w-5 h-5 text-brand-orange" />
                <span>Chat WhatsApp Admin</span>
              </button>
            </motion.div>

            {/* Live Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-900"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-display font-black text-white">50.000+</div>
                <div className="text-xs text-zinc-500 font-mono uppercase tracking-wider mt-1">Stok Unit Set</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display font-black text-brand-orange-light">6+</div>
                <div className="text-xs text-zinc-500 font-mono uppercase tracking-wider mt-1">Kota Layanan</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display font-black text-white">100%</div>
                <div className="text-xs text-zinc-500 font-mono uppercase tracking-wider mt-1">Standard K3 Aman</div>
              </div>
            </motion.div>
          </div>

          {/* Hero Showcase Image */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mx-auto max-w-md lg:max-w-none group"
            >
              {/* Image border orange glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-orange to-amber-600 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
              
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black bg-brand-gray">
                <img
                  id="hero-scaffolding-img"
                  src="/images/scaffolding_hero.jpg"
                  alt="Sewa Scaffolding Premium Surabaya"
                  className="w-full h-[320px] sm:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image overlay shadow */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />

                {/* Floating badge over image */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-brand-dark/85 backdrop-blur-md border border-white/10 flex items-center gap-4 shadow-lg">
                  <div className="w-12 h-12 rounded-lg bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center shrink-0">
                    <Anchor className="w-6 h-6 text-brand-orange-light" />
                  </div>
                  <div>
                    <h3 className="text-sm font-display font-bold text-white">Scaffolding Bromo 11</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">Sewa Terpercaya Sejak Tahun 2018 di Surabaya</p>
                  </div>
                </div>
              </div>

              {/* Floating industrial badge top right */}
              <div className="absolute -top-4 -right-4 p-3 rounded-lg bg-zinc-900 border border-brand-orange/30 shadow-lg text-center font-mono">
                <span className="block text-[10px] text-zinc-500 uppercase tracking-widest">Kondisi Alat</span>
                <span className="block text-sm font-bold text-brand-orange-light font-display">99% Layak Pakai</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
