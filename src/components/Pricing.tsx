import { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { PRICING_PACKAGES } from '../data';
import { motion } from 'motion/react';

interface PricingProps {
  onSelectPricePackage?: (packageName: string, durationUnit: 'Hari' | 'Minggu' | 'Bulan') => void;
}

export default function Pricing({ onSelectPricePackage }: PricingProps) {
  // Calculator States
  const [calcNumSets, setCalcNumSets] = useState(50);
  const [calcDuration, setCalcDuration] = useState(1);
  const [calcUnit, setCalcUnit] = useState<'Hari' | 'Minggu' | 'Bulan'>('Bulan');

  // Rate calculator helper
  const getUnitRate = () => {
    if (calcUnit === 'Hari') return 15000;
    if (calcUnit === 'Minggu') return 45000;
    return 120000; // Bulanan
  };

  const calculateTotalCost = () => {
    let base = calcNumSets * calcDuration * getUnitRate();
    // Bulk discounts for high set counts
    if (calcNumSets >= 100) base *= 0.90; // 10% discount for 100+ sets
    else if (calcNumSets >= 50) base *= 0.95; // 5% discount for 50+ sets
    return base;
  };

  const handleSelectPackage = (pkgName: string) => {
    if (onSelectPricePackage) {
      let unit: 'Hari' | 'Minggu' | 'Bulan' = 'Bulan';
      if (pkgName.includes('Harian')) unit = 'Hari';
      else if (pkgName.includes('Mingguan')) unit = 'Minggu';
      
      onSelectPricePackage(pkgName, unit);

      // Scroll to booking form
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
    }
  };

  const formatRupiah = (num: number) => {
    return 'Rp ' + num.toLocaleString('id-ID');
  };

  return (
    <section id="harga" className="py-24 bg-brand-dark relative border-t border-zinc-900">
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Skema Harga Sewa
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Tarif Sewa Scaffolding <span className="text-brand-orange-light">Transparan</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Dapatkan penawaran harga sewa scaffolding besi termurah di Surabaya dengan masa sewa harian, mingguan, hingga bulanan yang fleksibel. Tidak ada biaya tersembunyi.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {PRICING_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-2xl p-8 border bg-gradient-to-b flex flex-col justify-between ${pkg.color}`}
            >
              {/* Popular badge */}
              {pkg.isPopular && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full bg-brand-orange text-white text-[11px] font-mono font-bold tracking-wider uppercase shadow-md shadow-brand-orange/20">
                  Rekomendasi Kontraktor
                </span>
              )}

              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-mono font-bold text-brand-orange-light uppercase tracking-widest">{pkg.badge}</span>
                    <h3 className="font-display font-black text-2xl text-white mt-1">{pkg.name}</h3>
                  </div>
                </div>

                {/* Price display */}
                <div className="mt-5 pb-5 border-b border-zinc-800/80 flex items-baseline">
                  <span className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">{pkg.price}</span>
                  <span className="text-zinc-400 text-xs font-mono ml-2">/ {pkg.period}</span>
                </div>

                {/* Features checklist */}
                <ul className="mt-6 space-y-3.5 text-xs text-zinc-300">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <LucideIcons.Check className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  id={`pricing-select-${idx}`}
                  onClick={() => handleSelectPackage(pkg.name)}
                  className={`w-full py-3.5 rounded-xl font-display font-bold text-center text-xs tracking-wider uppercase cursor-pointer transition-all duration-300 ${
                    pkg.isPopular
                      ? 'bg-brand-orange hover:bg-brand-orange-light text-white shadow-lg shadow-brand-orange/20'
                      : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  Sewa Paket {pkg.name.split(' ')[1]}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Cost Estimator Calculator Widget */}
        <div className="mt-16 bg-brand-gray/30 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Calculator controls */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <h3 className="font-display font-bold text-sm text-brand-orange flex items-center gap-2">
                  <LucideIcons.Calculator className="w-4 h-4" />
                  Kalkulator Estimasi Biaya
                </h3>
                <h4 className="font-display font-black text-xl text-white mt-1">Hitung Estimasi Anggaran Anda</h4>
              </div>

              {/* Slider for number of sets */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <span>Volume Penyewaan (Jumlah Set)</span>
                  <span className="font-mono text-white font-bold">{calcNumSets} Set</span>
                </div>
                <input
                  id="calc-sets-range"
                  type="range"
                  min="10"
                  max="500"
                  step="10"
                  value={calcNumSets}
                  onChange={(e) => setCalcNumSets(parseInt(e.target.value))}
                  className="w-full accent-brand-orange h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                  <span>Min: 10 Set</span>
                  <span>100 Set (Diskon 10%)</span>
                  <span>Max: 500 Set</span>
                </div>
              </div>

              {/* Slider for Duration */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-zinc-400">
                  <span>Durasi Sewa ({calcUnit})</span>
                  <span className="font-mono text-white font-bold">{calcDuration} {calcUnit}</span>
                </div>
                <input
                  id="calc-duration-range"
                  type="range"
                  min="1"
                  max={calcUnit === 'Hari' ? 30 : calcUnit === 'Minggu' ? 12 : 24}
                  step="1"
                  value={calcDuration}
                  onChange={(e) => setCalcDuration(parseInt(e.target.value))}
                  className="w-full accent-brand-orange h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                />
                
                {/* Period Selector Tabs */}
                <div className="flex p-1 rounded-lg bg-zinc-950 border border-zinc-800 mt-2">
                  {(['Hari', 'Minggu', 'Bulan'] as const).map((unit) => (
                    <button
                      key={unit}
                      onClick={() => {
                        setCalcUnit(unit);
                        setCalcDuration(1); // reset duration when units change
                      }}
                      className={`flex-1 text-center py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                        calcUnit === unit
                          ? 'bg-zinc-900 text-brand-orange-light border border-zinc-800'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {unit === 'Hari' ? 'Harian' : unit === 'Minggu' ? 'Mingguan' : 'Bulanan'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Output */}
            <div className="md:col-span-5 bg-zinc-950/60 border border-zinc-800 rounded-xl p-6 text-center space-y-4">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Total Estimasi Harga</span>
              
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-display font-black text-brand-orange-light tracking-tight">
                  {formatRupiah(calculateTotalCost())}
                </div>
                {calcNumSets >= 50 && (
                  <span className="inline-block text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Diskon Volume {calcNumSets >= 100 ? '10%' : '5%'} Aktif
                  </span>
                )}
              </div>

              <div className="text-xs text-zinc-400 space-y-2 text-left pt-3 border-t border-zinc-900">
                <div className="flex justify-between">
                  <span>Harga per set:</span>
                  <span className="font-mono text-zinc-300">{formatRupiah(getUnitRate())}</span>
                </div>
                <div className="flex justify-between">
                  <span>Jumlah sewa:</span>
                  <span className="font-mono text-zinc-300">{calcNumSets} Set</span>
                </div>
                <div className="flex justify-between">
                  <span>Masa sewa:</span>
                  <span className="font-mono text-zinc-300">{calcDuration} {calcUnit}</span>
                </div>
              </div>

              <button
                id="calc-rent-btn"
                onClick={() => {
                  if (onSelectPricePackage) {
                    onSelectPricePackage(`Kalkulator Estimasi (${calcNumSets} Set - ${calcDuration} ${calcUnit})`, calcUnit);
                    
                    // Pre-populate quantity state in component if possible, but at least trigger scroll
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
                  }
                }}
                className="w-full py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider text-white bg-brand-orange hover:bg-brand-orange-light shadow-md shadow-brand-orange/10 hover:shadow-brand-orange/30 transition-all cursor-pointer"
              >
                Pesan Estimasi Ini
              </button>
            </div>
          </div>
        </div>

        {/* Small note */}
        <p className="text-center text-xs text-zinc-500 mt-8 max-w-2xl mx-auto">
          * Catatan: Harga di atas merupakan estimasi tarif dasar sewa alat perancah. Harga dapat berubah sesuai dengan total jumlah unit set yang disewa, durasi masa sewa, dan radius jarak pengiriman lokasi proyek. Hubungi admin WhatsApp kami untuk mendapatkan penawaran surat harga formal resmi.
        </p>

      </div>
    </section>
  );
}
