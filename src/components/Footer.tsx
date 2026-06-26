import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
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

  const seoKeywords = [
    'Sewa Scaffolding Surabaya',
    'Rental Scaffolding Surabaya',
    'Sewa Steger Surabaya',
    'Rental Main Frame Surabaya',
    'Perancah Surabaya',
    'Scaffolding Murah Surabaya',
    'Jasa Sewa Scaffolding Surabaya'
  ];

  return (
    <footer id="site-footer" className="bg-[#070709] border-t border-zinc-900 pt-16 pb-8 text-zinc-400 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <a
              id="footer-logo-link"
              href="#"
              onClick={handleScrollToTop}
              className="flex items-center space-x-3 group"
            >
              <div className="bg-brand-orange text-white p-2 rounded-lg font-display font-black tracking-tighter text-xl group-hover:bg-brand-orange-light transition-colors">
                B11
              </div>
              <div>
                <span className="font-display font-bold text-lg leading-none tracking-wide text-white block">
                  SCAFFOLDING BROMO 11
                </span>
                <span className="text-[10px] font-mono tracking-widest text-brand-orange-light font-bold flex items-center gap-1 uppercase mt-0.5">
                  <ShieldCheck className="w-3 h-3 text-brand-orange-light inline" />
                  Surabaya Raya
                </span>
              </div>
            </a>
            
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              Perusahaan penyedia jasa sewa scaffolding / steger besi tubular berkualitas tinggi untuk menunjang aneka proyek konstruksi sipil, pengecoran dak beton, perbaikan rumah, renovasi ruko, hingga pengecatan gedung bertingkat tinggi di wilayah Surabaya, Sidoarjo, Gresik, Mojokerto, Lamongan, dan Pasuruan.
            </p>

            {/* SEO Tag list */}
            <div className="pt-2">
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest block mb-2 font-bold">Layanan Terkait SEO</span>
              <div className="flex flex-wrap gap-1.5">
                {seoKeywords.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono bg-zinc-900 text-zinc-600 hover:text-zinc-500 hover:bg-zinc-800/40 px-2 py-0.5 rounded border border-zinc-800/40 transition-colors"
                  >
                    #{tag.replace(/\s+/g, '')}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider font-mono">Navigasi</h3>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Keunggulan Kami', href: '#keunggulan' },
                { label: 'Layanan Rental', href: '#layanan' },
                { label: 'Stok Warehouse', href: '#stok' },
                { label: 'Daftar Harga', href: '#harga' },
                { label: 'Sistem Cara Sewa', href: '#cara-sewa' },
                { label: 'Portfolio Proyek', href: '#portfolio' },
                { label: 'Pertanyaan Umum (FAQ)', href: '#faq' }
              ].map((link) => (
                <li key={link.label}>
                  <a
                    id={`footer-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office & Operational Hours info */}
          <div className="md:col-span-4 space-y-4 text-xs">
            <h3 className="text-white font-display font-bold text-sm uppercase tracking-wider font-mono">Informasi Kontak</h3>
            
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-zinc-500 leading-relaxed">
                  <strong className="text-zinc-300">Gudang Utama:</strong> Jl. Bromo No.11, Sawahan, Kec. Sawahan, Kota Surabaya, Jawa Timur 60251
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <span>
                  <strong className="text-zinc-300">WhatsApp:</strong>{' '}
                  <a id="footer-phone-link" href="https://wa.me/6281358584712" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-colors">
                    +62 813-5858-4712
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <div className="space-y-0.5 text-zinc-500">
                  <span className="block text-zinc-300 font-bold">Jam Operasional:</span>
                  <span className="block">Senin - Sabtu: 08:00 - 17:00 WIB</span>
                  <span className="block text-brand-orange-light">Minggu & Tanggal Merah: Buka khusus darurat (Janji Temu WhatsApp)</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright and scrolls */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <div>
            &copy; {new Date().getFullYear()} <span className="text-zinc-400 font-bold">Scaffolding Bromo 11 Surabaya</span>. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-700">Didesain dengan keandalan K3 tinggi</span>
            <button
              id="back-to-top-btn"
              onClick={handleScrollToTop}
              className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-brand-orange hover:bg-brand-orange flex items-center justify-center transition-all cursor-pointer shadow"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
