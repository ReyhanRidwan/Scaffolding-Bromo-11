import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';
import { INVENTORY_ITEMS } from '../data';
import { motion } from 'motion/react';

interface InventoryProps {
  onAddItemsToCart?: (items: Record<string, number>) => void;
}

export default function Inventory({ onAddItemsToCart }: InventoryProps) {
  const [selectedItem, setSelectedItem] = useState(INVENTORY_ITEMS[0]);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'inv-1': 50,
    'inv-2': 100,
    'inv-3': 20,
    'inv-4': 20,
    'inv-5': 10,
    'inv-6': 10,
    'inv-7': 4,
  });

  const handleQtyChange = (id: string, value: number) => {
    if (value < 0) return;
    setQuantities(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleAddToCart = () => {
    if (onAddItemsToCart) {
      onAddItemsToCart(quantities);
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

  // Calculate estimated loading weight (in kg) for industrial realistic touch
  // e.g. Main frame 12kg, cross brace 3.5kg, jack base 4.5kg, uhead 4.5kg, catwalk 15kg, ladder 14kg, wheel 4.5kg
  const itemWeights: Record<string, number> = {
    'inv-1': 12.0,
    'inv-2': 3.5,
    'inv-3': 4.5,
    'inv-4': 4.5,
    'inv-5': 15.0,
    'inv-6': 14.0,
    'inv-7': 4.5
  };

  const calculateTotalWeight = () => {
    let total = 0;
    Object.keys(quantities).forEach(id => {
      total += (quantities[id] || 0) * (itemWeights[id] || 0);
    });
    return total;
  };

  return (
    <section id="stok" className="py-24 bg-[#0a0a0c] relative border-t border-zinc-900">
      <div className="absolute top-0 left-0 w-80 h-80 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Real-time Ready Stock
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Dashboard Inventory & <span className="text-brand-orange-light">Ketersediaan Alat</span>
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Pantau status ketersediaan suku cadang dan aksesori scaffolding langsung dari gudang pusat kami. Gunakan simulator kuantitas untuk memperkirakan volume pengiriman proyek Anda.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: List of items in ERP style */}
          <div className="lg:col-span-7 bg-brand-gray/30 border border-zinc-800/80 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-pulse" />
                <span className="text-xs font-mono font-bold tracking-wider text-zinc-400 uppercase">Live Warehouse Database</span>
              </div>
              <span className="text-xs text-zinc-500 font-mono">ID: SURABAYA_WH_11</span>
            </div>

            <div className="space-y-2.5">
              {INVENTORY_ITEMS.map((item) => {
                const IconComponent = (LucideIcons as any)[item.iconName] || LucideIcons.HelpCircle;
                const isSelected = selectedItem.id === item.id;
                const currentQty = quantities[item.id] || 0;

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-brand-gray border-brand-orange shadow-lg'
                        : 'bg-brand-dark/40 border-zinc-800/60 hover:border-zinc-700/80'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-brand-orange text-white border-brand-orange'
                          : 'bg-zinc-900 text-brand-orange-light border-zinc-800'
                      }`}>
                        <IconComponent className="w-5 h-5 stroke-[1.8]" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-white">{item.name}</h3>
                        <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Berat: ~{itemWeights[item.id]} Kg / Unit</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 mt-3 sm:mt-0 pt-3 sm:pt-0 border-t border-zinc-800/60 sm:border-t-0">
                      <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                        item.status === 'Ready'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {item.status}
                      </span>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => handleQtyChange(item.id, currentQty - 5)}
                          className="w-7 h-7 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          value={currentQty}
                          onChange={(e) => handleQtyChange(item.id, parseInt(e.target.value) || 0)}
                          className="w-12 text-center text-xs font-mono font-bold bg-zinc-900/50 border border-zinc-800 text-white rounded py-1"
                        />
                        <button
                          onClick={() => handleQtyChange(item.id, currentQty + 5)}
                          className="w-7 h-7 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Note alert badge */}
            <div className="mt-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 flex gap-3">
              <LucideIcons.AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-200/85 leading-relaxed">
                <span className="font-bold">Info Ketersediaan:</span> Stok selalu berubah mengikuti ketersediaan harian proyek di Surabaya. Hubungi kami segera untuk memastikan jumlah unit yang aman untuk dipesan.
              </p>
            </div>
          </div>

          {/* Right panel: Detail of selected item & order summary */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Technical Spec Box */}
            <div className="bg-brand-gray/30 border border-zinc-800/80 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/[0.02] rounded-full blur-xl pointer-events-none" />
              
              <h3 className="font-display font-bold text-sm uppercase text-brand-orange-light tracking-wider font-mono">Detail Spesifikasi</h3>
              <h2 className="font-display font-black text-2xl text-white mt-2">{selectedItem.name}</h2>
              <p className="text-zinc-400 text-xs mt-3 leading-relaxed">{selectedItem.description}</p>

              <div className="mt-5 pt-5 border-t border-zinc-800/80">
                <span className="block text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-3">Dimensi & Kapasitas Teknis</span>
                <ul className="space-y-2">
                  {selectedItem.specs.map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-center gap-2.5 text-xs text-zinc-300">
                      <LucideIcons.Check className="w-4 h-4 text-brand-orange shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Simulated Quote / Loading Volume Summary */}
            <div className="bg-brand-gray/20 border border-brand-orange/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-orange/[0.04] rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="font-display font-bold text-xs uppercase text-zinc-500 tracking-wider font-mono flex items-center gap-1.5">
                <LucideIcons.Sliders className="w-3.5 h-3.5 text-brand-orange" />
                Simulasi Kebutuhan Proyek
              </h3>

              <div className="mt-4 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Total Macam Item</span>
                  <span className="font-mono text-white font-bold">{(Object.values(quantities) as number[]).filter(q => q > 0).length} Macam</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Total Kuantitas Alat</span>
                  <span className="font-mono text-white font-bold">{(Object.values(quantities) as number[]).reduce((a, b) => a + b, 0)} Pcs / Set</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Estimasi Beban Logistik</span>
                  <span className="font-mono text-brand-orange-light font-bold">~{(calculateTotalWeight() / 1000).toFixed(2)} Ton</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Rekomendasi Armada</span>
                  <span className="font-mono text-emerald-400 font-bold uppercase text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {calculateTotalWeight() < 1000 ? 'Pick Up' : calculateTotalWeight() < 3500 ? 'Truk Engkel' : 'Truk CDD Double'}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-800">
                <button
                  id="inventory-apply-btn"
                  onClick={handleAddToCart}
                  disabled={(Object.values(quantities) as number[]).reduce((a, b) => a + b, 0) === 0}
                  className="w-full py-3 rounded-xl font-display font-bold text-white bg-brand-orange hover:bg-brand-orange-light transition-all duration-300 shadow-md shadow-brand-orange/10 flex items-center justify-center gap-2 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <LucideIcons.ShoppingCart className="w-4 h-4" />
                  Pindahkan ke Form Pemesanan
                </button>
                <p className="text-[10px] text-zinc-500 text-center mt-2.5">
                  Klik tombol di atas untuk mengirim daftar simulasi alat ini ke form sewa.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
