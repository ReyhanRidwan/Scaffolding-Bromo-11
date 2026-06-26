import { useState } from 'react';
import { ChevronDown, HelpCircle, Phone } from 'lucide-react';
import { FAQS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setExpandedIndex(prev => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-24 bg-brand-dark relative border-t border-zinc-900">
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Pertanyaan Umum
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Tanya Jawab <span className="text-brand-orange-light">FAQ</span> Sewa Scaffolding
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Menyajikan jawaban atas keraguan umum seputar sistem penyewaan perancah besi di Scaffolding Bromo 11 Surabaya.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <div
                key={faq.id}
                id={`faq-item-${idx}`}
                className="bg-brand-gray/20 border border-zinc-800/80 rounded-xl overflow-hidden transition-all duration-300 hover:border-zinc-700"
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-white font-display font-bold text-sm sm:text-base cursor-pointer hover:text-brand-orange-light transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <HelpCircle className="w-5 h-5 text-brand-orange shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-zinc-500 shrink-0 ml-4"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-zinc-900/40">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Live support panel */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-900/60 border border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-white font-display font-bold text-base">Pertanyaan Anda Belum Terjawab?</h4>
            <p className="text-xs text-zinc-500">Admin responsif kami online siap menjawab konsultasi teknis & penawaran khusus Anda.</p>
          </div>
          <a
            id="faq-whatsapp-cta"
            href="https://wa.me/6281358584712?text=Halo%20Admin%20Scaffolding%20Bromo%2011%20Surabaya%2C%20ada%20pertanyaan%20yang%20ingin%20saya%20tanyakan%20seputar%20sewa%20scaffolding..."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl text-xs font-display font-bold text-white bg-emerald-600 hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-600/10 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-white" />
            <span>Chat WhatsApp CS</span>
          </a>
        </div>

      </div>
    </section>
  );
}
