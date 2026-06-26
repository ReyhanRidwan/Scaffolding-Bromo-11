import React, { useState } from 'react';
import { X, Search, ChevronLeft, ChevronRight, MapPin, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  imageUrl: string;
  desc: string;
}

const ALL_PROJECTS: Project[] = [
  {
    id: 'p-1',
    title: 'Konstruksi Gedung Bertingkat 15 Lantai',
    category: 'Gedung Bertingkat',
    location: 'Surabaya Pusat',
    imageUrl: '/images/scaffolding_project_building.jpg',
    desc: 'Penyediaan 5.000 set scaffolding galvanis untuk konstruksi hotel komersial. Memenuhi standar K3 safety tinggi dengan tangga internal dan jaring pengaman.'
  },
  {
    id: 'p-2',
    title: 'Pembangunan Gudang Distribusi E-Commerce',
    category: 'Gudang',
    location: 'Sidoarjo',
    imageUrl: '/images/scaffolding_warehouse.jpg',
    desc: 'Pemasangan scaffolding setinggi 12 meter tanpa tiang sela untuk mempermudah pengecoran struktur baja atap bentang lebar.'
  },
  {
    id: 'p-3',
    title: 'Renovasi Rumah Mewah Klasik Modern',
    category: 'Proyek Rumah',
    location: 'Surabaya Timur (Dharmahusada)',
    imageUrl: '/images/scaffolding_renovation.jpg',
    desc: 'Sewa harian scaffolding ringan 25 set untuk pengerjaan detail relief profil eksterior dan pemasangan kusen jendela lantai dua.'
  },
  {
    id: 'p-4',
    title: 'Pengecatan Ulang Eksterior Hotel & Mall',
    category: 'Pengecatan',
    location: 'Surabaya Barat',
    imageUrl: '/images/scaffolding_painting.jpg',
    desc: 'Penggunaan scaffolding berjalan (mobile tower scaffold) dengan roda heavy-duty bersistem rem untuk mempercepat pengerjaan fasad samping.'
  },
  {
    id: 'p-5',
    title: 'Pipa Reboiler Instalasi Pabrik Kimia',
    category: 'Pabrik',
    location: 'Gresik (Manyar)',
    imageUrl: '/images/scaffolding_hero.jpg',
    desc: 'Aplikasi scaffolding heavy-duty di area pipa industri pemanas uap suhu tinggi. Struktur dilengkapi catwalk antislip penahan beban berat material perpipaan.'
  },
  {
    id: 'p-6',
    title: 'Renovasi Ruko Niaga Tiga Lantai',
    category: 'Ruko',
    location: 'Mojokerto',
    imageUrl: '/images/scaffolding_delivery.jpg',
    desc: 'Sewa mingguan 40 set scaffolding untuk pembersihan fasad kaca depan, pengerjaan kelistrikan, dan renovasi dak teras luar ruko.'
  },
  {
    id: 'p-7',
    title: 'Pemasangan Struktur Overhead Girder',
    category: 'Infrastruktur',
    location: 'Pasuruan (Gempol)',
    imageUrl: '/images/scaffolding_delivery.jpg',
    desc: 'Suplai perancah pembantu pengecoran balok beton pratekan untuk jalan layang baru. Struktur kokoh teruji menahan beban berton-ton beton basah.'
  },
  {
    id: 'p-8',
    title: 'Renovasi Atap & Plafon Masjid Jami Raya',
    category: 'Renovasi',
    location: 'Lamongan',
    imageUrl: '/images/scaffolding_renovation.jpg',
    desc: 'Struktur perancah khusus bertingkat di atas karpet ibadah untuk pengerjaan kubah dalam masjid, dipasang dengan bantalan pelindung khusus pada kaki pipa.'
  }
];

const CATEGORIES = [
  'Semua',
  'Proyek Rumah',
  'Gedung Bertingkat',
  'Renovasi',
  'Gudang',
  'Pabrik',
  'Pengecatan',
  'Ruko',
  'Infrastruktur'
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'Semua'
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter(p => p.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => {
        if (prev === null) return null;
        return prev === 0 ? filteredProjects.length - 1 : prev - 1;
      });
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => {
        if (prev === null) return null;
        return prev === filteredProjects.length - 1 ? 0 : prev + 1;
      });
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-[#0a0a0c] relative border-t border-zinc-900">
      <div className="absolute top-0 left-0 w-80 h-80 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Dokumentasi Proyek
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Portfolio <span className="text-brand-orange-light">Konstruksi</span> Bromo 11
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Menampilkan galeri foto riil penggunaan scaffolding kami di berbagai lokasi proyek kontraktor di Surabaya, Sidoarjo, Gresik, dan sekitarnya. Klik gambar untuk melihat spesifikasi detail.
          </p>
        </div>

        {/* Categories filter list */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              id={`portfolio-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-display font-bold transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/10'
                  : 'text-zinc-400 hover:text-white bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Masonry/Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, idx) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative bg-brand-gray/30 border border-zinc-800 rounded-xl overflow-hidden cursor-pointer hover:border-brand-orange/50 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-[4/3] bg-brand-gray">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Zoom indicator on hover */}
                  <div className="absolute inset-0 bg-brand-dark/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Search className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-brand-dark/80 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold uppercase text-brand-orange-light">
                    {p.category}
                  </div>
                </div>

                {/* Text Footer */}
                <div className="p-4 bg-brand-gray/10 flex-grow flex flex-col justify-between">
                  <h3 className="font-display font-bold text-sm text-white group-hover:text-brand-orange-light transition-colors line-clamp-1">
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-zinc-500 text-[11px] mt-2">
                    <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                    <span>{p.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              id="portfolio-lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-brand-dark/95 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-4"
            >
              <button
                id="lightbox-close"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center cursor-pointer hover:bg-zinc-800 z-10"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-w-4xl w-full flex flex-col md:flex-row bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
                
                {/* Left image holder with sliders */}
                <div className="relative md:w-2/3 aspect-[4/3] bg-brand-gray flex items-center">
                  <img
                    id="lightbox-main-img"
                    src={filteredProjects[lightboxIndex].imageUrl}
                    alt={filteredProjects[lightboxIndex].title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Arrows */}
                  <button
                    id="lightbox-prev"
                    onClick={handlePrev}
                    className="absolute left-4 w-9 h-9 rounded-full bg-brand-dark/85 backdrop-blur-md border border-zinc-800 text-white flex items-center justify-center hover:bg-brand-orange cursor-pointer hover:border-brand-orange shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    id="lightbox-next"
                    onClick={handleNext}
                    className="absolute right-4 w-9 h-9 rounded-full bg-brand-dark/85 backdrop-blur-md border border-zinc-800 text-white flex items-center justify-center hover:bg-brand-orange cursor-pointer hover:border-brand-orange shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Right text panel */}
                <div className="p-6 md:w-1/3 flex flex-col justify-between bg-[#111114]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold bg-brand-orange/10 text-brand-orange-light border border-brand-orange/20 px-2 py-0.5 rounded uppercase">
                        <Tag className="w-3 h-3" />
                        {filteredProjects[lightboxIndex].category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-zinc-500">
                        <MapPin className="w-3 h-3 text-brand-orange" />
                        {filteredProjects[lightboxIndex].location}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-lg text-white leading-tight">
                      {filteredProjects[lightboxIndex].title}
                    </h2>
                    
                    <p className="text-zinc-400 text-xs leading-relaxed">
                      {filteredProjects[lightboxIndex].desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-zinc-800/80 mt-6 flex flex-col gap-2">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Kebutuhan Proyek Mirip?</span>
                    <a
                      id="lightbox-wa-cta"
                      href={`https://wa.me/6281358584712?text=Halo%20Admin%20Bromo%2011%20Surabaya%2C%20saya%20tertarik%20dengan%20proyek%20"${encodeURIComponent(filteredProjects[lightboxIndex].title)}"%20dan%20ingin%20sewa%20scaffolding%20untuk%20kebutuhan%20serupa.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-lg text-xs font-display font-bold text-center text-white bg-brand-orange hover:bg-brand-orange-light shadow-md shadow-brand-orange/10 transition-colors flex items-center justify-center gap-2"
                    >
                      Tanya Solusi Ini Ke WA
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
