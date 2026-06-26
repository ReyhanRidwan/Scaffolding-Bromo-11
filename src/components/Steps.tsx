import { STEPS } from '../data';
import { motion } from 'motion/react';
import { ArrowRight, HelpCircle } from 'lucide-react';

export default function Steps() {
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
    <section id="cara-sewa" className="py-24 bg-brand-dark relative border-t border-zinc-900">
      <div className="absolute top-10 left-10 w-72 h-72 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Sistem Prosedur Sewa
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            6 Langkah Mudah <span className="text-brand-orange-light">Cara Sewa</span> Scaffolding
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Sistem administrasi dan pengiriman sewa scaffolding kami dirancang seefisien mungkin untuk mempermudah operasional di lapangan proyek Anda.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Central progress bar line on desktop */}
          <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-brand-orange/60 via-zinc-800 to-transparent hidden lg:block translate-x-[-0.5px]" />

          <div className="space-y-12 lg:space-y-20 relative">
            {STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
                >
                  {/* Left Column (Content if Even, Number if Odd on Desktop) */}
                  <div className={`order-2 lg:order-none ${isEven ? 'text-left lg:text-right' : 'text-left lg:pl-16'}`}>
                    {isEven ? (
                      <div className="space-y-3">
                        <div className="inline-flex items-center gap-2 lg:flex-row-reverse">
                          <span className="text-xs font-mono text-brand-orange font-bold uppercase tracking-wider">Tahap {step.number}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-white">{step.title}</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-xl lg:ml-auto">{step.desc}</p>
                      </div>
                    ) : (
                      // Placeholder space on desktop for alternating layout
                      <div className="hidden lg:block text-right pr-16">
                        <span className="text-8xl font-display font-black text-zinc-900/40 select-none">{step.number}</span>
                      </div>
                    )}
                  </div>

                  {/* Right Column (Number if Even, Content if Odd on Desktop) */}
                  <div className={`order-3 lg:order-none ${isEven ? 'text-left lg:pl-16' : 'text-left'}`}>
                    {isEven ? (
                      // Placeholder space on desktop for alternating layout
                      <div className="hidden lg:block text-left pl-16">
                        <span className="text-8xl font-display font-black text-zinc-900/40 select-none">{step.number}</span>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div>
                          <span className="text-xs font-mono text-brand-orange font-bold uppercase tracking-wider">Tahap {step.number}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-white">{step.title}</h3>
                        <p className="text-zinc-400 text-sm leading-relaxed max-w-xl">{step.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Centered step bullet icon on desktop */}
                  <div className="absolute left-[50%] translate-x-[-50%] hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-brand-dark border-2 border-brand-orange text-white text-xs font-mono font-bold shadow-lg shadow-brand-orange/10 z-10">
                    {step.number}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quick Question CTA */}
        <div className="text-center mt-20">
          <button
            id="steps-booking-btn"
            onClick={() => handleScrollTo('#booking')}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-display font-bold text-white bg-brand-orange hover:bg-brand-orange-light shadow-lg shadow-brand-orange/20 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            Isi Form Pemesanan Sekarang
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
