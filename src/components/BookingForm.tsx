import React, { useState, useEffect } from 'react';
import { Phone, Calendar, MapPin, Building, ClipboardList, Info, FileText, CheckCircle2, ShoppingCart } from 'lucide-react';
import { INVENTORY_ITEMS } from '../data';
import { BookingFormInput } from '../types';

interface BookingFormProps {
  prefilledQuantities?: Record<string, number>;
  prefilledPackage?: string;
  prefilledUnit?: 'Hari' | 'Minggu' | 'Bulan';
}

export default function BookingForm({ prefilledQuantities, prefilledPackage, prefilledUnit }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormInput>({
    name: '',
    phone: '',
    companyName: '',
    projectLocation: '',
    projectType: 'Rumah',
    itemQuantities: {
      'inv-1': 10,
      'inv-2': 20,
      'inv-3': 0,
      'inv-4': 0,
      'inv-5': 0,
      'inv-6': 0,
      'inv-7': 0,
    },
    rentalDuration: '1',
    durationUnit: 'Bulan',
    startDate: '',
    notes: ''
  });

  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Apply pre-filled quantities when they change (e.g. from the inventory simulator)
  useEffect(() => {
    if (prefilledQuantities) {
      setFormData(prev => ({
        ...prev,
        itemQuantities: { ...prev.itemQuantities, ...prefilledQuantities }
      }));
    }
  }, [prefilledQuantities]);

  // Apply pre-filled package selection from the pricing cards
  useEffect(() => {
    if (prefilledPackage) {
      setFormData(prev => ({
        ...prev,
        notes: `Tertarik dengan paket sewa: ${prefilledPackage}. ` + (prev.notes || '')
      }));
    }
    if (prefilledUnit) {
      setFormData(prev => ({
        ...prev,
        durationUnit: prefilledUnit
      }));
    }
  }, [prefilledPackage, prefilledUnit]);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleQtyChange = (itemId: string, val: number) => {
    if (val < 0) return;
    setFormData(prev => ({
      ...prev,
      itemQuantities: {
        ...prev.itemQuantities,
        [itemId]: val
      }
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFileName(e.target.files[0].name);
    } else {
      setSelectedFileName('');
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Nama Lengkap wajib diisi.';
    if (!formData.phone.trim()) return 'Nomor WhatsApp wajib diisi.';
    if (!formData.projectLocation.trim()) return 'Lokasi Proyek wajib diisi.';
    if (!formData.startDate) return 'Tanggal Mulai Sewa wajib diisi.';
    if (parseInt(formData.rentalDuration) <= 0 || isNaN(parseInt(formData.rentalDuration))) return 'Durasi sewa harus lebih besar dari 0.';
    
    // Check if at least one item quantity is > 0
    const totalItems = (Object.values(formData.itemQuantities) as number[]).reduce((a, b) => a + b, 0);
    if (totalItems <= 0) return 'Anda wajib memilih minimal 1 unit/komponen scaffolding untuk disewa.';
    
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const error = validateForm();
    if (error) {
      setErrorMessage(error);
      return;
    }

    setFormSubmitted(true);

    // Build items description block
    let itemsBlock = '';
    INVENTORY_ITEMS.forEach(item => {
      const qty = formData.itemQuantities[item.id] || 0;
      if (qty > 0) {
        itemsBlock += `- ${item.name}: ${qty} Unit\n`;
      }
    });

    // Formatting WA Message
    const whatsappNumber = '6281358584712'; // admin bromo 11 surabaya
    const message = `Halo Admin Scaffolding Bromo 11 Surabaya,

Saya ingin melakukan reservasi sewa scaffolding dengan rincian data sebagai berikut:

📋 DATA PEMESANAN:
• Nama Lengkap: ${formData.name}
• No. WhatsApp: ${formData.phone}
• Nama Perusahaan: ${formData.companyName ? formData.companyName : '-'}
• Jenis Proyek: ${formData.projectType}
• Lokasi Proyek: ${formData.projectLocation}

🛠️ REKAP UNIT SCAFFOLDING YANG DIBUTUHKAN:
${itemsBlock}
⏱️ RENCANA MASA SEWA:
• Durasi Sewa: ${formData.rentalDuration} ${formData.durationUnit}
• Rencana Pengiriman: ${formData.startDate}
• Catatan Khusus: ${formData.notes ? formData.notes : '-'}
• Foto Lokasi Lampiran: ${selectedFileName ? `Ada (${selectedFileName})` : 'Tidak Ada'}

Mohon untuk segera dihitung biaya logistik dan dibuatkan penawaran harga sewa (Quotation) resminya. Terima kasih!`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Redirect user to WA after 1 second delay for feedback visual
    setTimeout(() => {
      window.open(waUrl, '_blank');
      setFormSubmitted(false);
    }, 1200);
  };

  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-[#0f0f12] to-brand-dark relative border-t border-zinc-900">
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-orange/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange-light text-xs font-mono font-bold uppercase tracking-wider mb-3">
            Formulir Sewa Online
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Ajukan Penyewaan <span className="text-brand-orange-light">Instan</span> Sekarang
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
            Isi formulir pemesanan wajib di bawah ini secara lengkap untuk mengajukan estimasi harga. Setelah dikirim, Anda akan langsung terhubung ke WhatsApp Admin kami beserta seluruh data pesanan Anda yang terisi rapi secara otomatis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left info column */}
          <div className="lg:col-span-4 bg-brand-gray/30 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-display font-bold text-lg text-white pb-3 border-b border-zinc-800 flex items-center gap-2">
                <Info className="w-5 h-5 text-brand-orange" />
                Panduan Mengisi Form
              </h3>

              <div className="space-y-4 text-xs text-zinc-300">
                <div className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange-light flex items-center justify-center shrink-0 font-bold font-mono">1</span>
                  <p className="leading-relaxed">Tentukan jumlah unit perancah pada kolom simulator kuantitas di sebelah kanan.</p>
                </div>
                <div className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange-light flex items-center justify-center shrink-0 font-bold font-mono">2</span>
                  <p className="leading-relaxed">Masukkan detail lokasi pengiriman serta tanggal rencana dimulainya proyek agar admin kami bisa menghitung rute angkut optimal.</p>
                </div>
                <div className="flex gap-3">
                  <span className="w-5 h-5 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange-light flex items-center justify-center shrink-0 font-bold font-mono">3</span>
                  <p className="leading-relaxed">Anda dapat mengunggah satu foto lokasi kerja untuk mempermudah kru bongkar-muat kami memetakan kondisi tanah pendaratan material.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-800 mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-brand-orange shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs text-zinc-500 font-mono uppercase tracking-wider">Hotline WA 24/7</h4>
                  <span className="text-sm font-bold text-white block mt-0.5">0813-5858-4712</span>
                </div>
              </div>
              <p className="text-[10px] text-zinc-500 leading-normal">
                Sistem perancah pipa baja galvanis yang kuat, aman, dan bersih untuk mendukung kelancaran pekerjaan Anda di atas ketinggian.
              </p>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-8 bg-brand-gray/20 border border-zinc-800 rounded-2xl p-6 sm:p-8 relative">
            
            {formSubmitted ? (
              <div className="absolute inset-0 bg-brand-dark/95 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center text-center p-6 z-10">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">Mengarahkan ke WhatsApp</h3>
                <p className="text-zinc-400 text-sm mt-2 max-w-sm">
                  Mengemas data reservasi Anda ke format chat WA otomatis... Mohon klik lanjutkan kirim di aplikasi WhatsApp Anda.
                </p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Form header validation alerts */}
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-center gap-2">
                  <span className="font-bold">Error:</span> {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Nama Lengkap */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Nama Lengkap <span className="text-brand-orange-light">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-zinc-500">
                      <FileText className="w-4 h-4" />
                    </span>
                    <input
                      id="form-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleTextChange}
                      placeholder="Masukkan nama lengkap Anda"
                      className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* No WhatsApp */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Nomor WhatsApp <span className="text-brand-orange-light">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-zinc-500">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      id="form-phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleTextChange}
                      placeholder="Contoh: 0813xxxxxxxx"
                      className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Nama Perusahaan */}
                <div className="space-y-2">
                  <label htmlFor="companyName" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Nama Perusahaan <span className="text-zinc-500 text-[10px]">(Opsional)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-zinc-500">
                      <Building className="w-4 h-4" />
                    </span>
                    <input
                      id="form-company"
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleTextChange}
                      placeholder="Contoh: PT. Maju Konstruksi"
                      className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Jenis Proyek */}
                <div className="space-y-2">
                  <label htmlFor="projectType" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Kategori Jenis Proyek
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-zinc-500">
                      <ClipboardList className="w-4 h-4" />
                    </span>
                    <select
                      id="form-project-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleTextChange}
                      className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl pl-10 pr-4 py-3 text-sm text-zinc-300 focus:outline-none transition-colors appearance-none"
                    >
                      <option value="Rumah">Proyek Rumah Tinggal</option>
                      <option value="Gedung">Gedung Bertingkat</option>
                      <option value="Renovasi">Renovasi Bangunan</option>
                      <option value="Gudang">Gudang / Workshop</option>
                      <option value="Pabrik">Instalasi Pabrik</option>
                      <option value="Pengecatan">Pekerjaan Pengecatan</option>
                      <option value="Ruko">Pembangunan Ruko</option>
                      <option value="Infrastruktur">Proyek Infrastruktur / Sipil</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Lokasi Proyek */}
              <div className="space-y-2">
                <label htmlFor="projectLocation" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                  Lokasi Alamat Proyek Pengiriman <span className="text-brand-orange-light">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-zinc-500">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <input
                    id="form-location"
                    type="text"
                    name="projectLocation"
                    required
                    value={formData.projectLocation}
                    onChange={handleTextChange}
                    placeholder="Masukkan nama jalan, kecamatan, dan kota lokasi proyek"
                    className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Scaffolding Quantities Panel */}
              <div className="bg-zinc-950/30 border border-zinc-800 rounded-xl p-4">
                <h3 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4 text-brand-orange" />
                  Kuantitas Unit yang Disewa (Minimal 1 unit)
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {INVENTORY_ITEMS.map((item) => (
                    <div key={item.id} className="flex justify-between items-center p-2.5 rounded bg-brand-gray/15 border border-zinc-800/40">
                      <span className="text-xs text-zinc-300 font-medium truncate max-w-[150px] sm:max-w-[180px]">{item.name}</span>
                      
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleQtyChange(item.id, (formData.itemQuantities[item.id] || 0) - 5)}
                          className="w-6 h-6 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs flex items-center justify-center hover:bg-zinc-800 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-mono text-white font-bold">
                          {formData.itemQuantities[item.id] || 0}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQtyChange(item.id, (formData.itemQuantities[item.id] || 0) + 5)}
                          className="w-6 h-6 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs flex items-center justify-center hover:bg-zinc-800 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Duration and start date */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                
                {/* Durasi Angka */}
                <div className="space-y-2">
                  <label htmlFor="rentalDuration" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Durasi Sewa <span className="text-brand-orange-light">*</span>
                  </label>
                  <input
                    id="form-duration"
                    type="number"
                    name="rentalDuration"
                    min="1"
                    required
                    value={formData.rentalDuration}
                    onChange={handleTextChange}
                    className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>

                {/* Satuan Durasi */}
                <div className="space-y-2">
                  <label htmlFor="durationUnit" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Satuan Periode
                  </label>
                  <select
                    id="form-duration-unit"
                    name="durationUnit"
                    value={formData.durationUnit}
                    onChange={handleTextChange}
                    className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none transition-colors appearance-none"
                  >
                    <option value="Hari">Hari (Harian)</option>
                    <option value="Minggu">Minggu (Mingguan)</option>
                    <option value="Bulan">Bulan (Bulanan)</option>
                  </select>
                </div>

                {/* Tanggal Mulai */}
                <div className="space-y-2">
                  <label htmlFor="startDate" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Tanggal Mulai Sewa <span className="text-brand-orange-light">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-zinc-500 pointer-events-none">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <input
                      id="form-start-date"
                      type="date"
                      name="startDate"
                      required
                      value={formData.startDate}
                      onChange={handleTextChange}
                      className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-300 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

              </div>

              {/* File upload & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Upload Foto */}
                <div className="space-y-2">
                  <label htmlFor="locationPhoto" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Upload Foto Lokasi <span className="text-zinc-500 text-[10px]">(Opsional)</span>
                  </label>
                  <div className="relative border-2 border-dashed border-zinc-800 hover:border-brand-orange transition-all rounded-xl p-4 text-center cursor-pointer bg-zinc-950/20">
                    <input
                      id="form-photo-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                    />
                    <div className="space-y-1">
                      <p className="text-xs text-zinc-400 font-semibold">
                        {selectedFileName ? 'Ubah File Terpilih' : 'Klik atau Seret Foto Ke Sini'}
                      </p>
                      <p className="text-[10px] text-zinc-500">
                        {selectedFileName ? selectedFileName : 'Maksimal ukuran file: 5MB (Format JPG/PNG)'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Catatan */}
                <div className="space-y-2">
                  <label htmlFor="notes" className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    Catatan Tambahan <span className="text-zinc-500 text-[10px]">(Opsional)</span>
                  </label>
                  <textarea
                    id="form-notes"
                    name="notes"
                    rows={2}
                    value={formData.notes}
                    onChange={handleTextChange}
                    placeholder="Sebutkan kendala proyek, rute jalan sempit, perpanjangan sewa, dsb."
                    className="w-full bg-zinc-950/50 border border-zinc-800 focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors resize-none"
                  />
                </div>

              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  id="form-submit-btn"
                  type="submit"
                  className="w-full py-4 rounded-xl font-display font-bold text-white bg-brand-orange hover:bg-brand-orange-light shadow-lg shadow-brand-orange/20 transition-all duration-300 flex items-center justify-center gap-3 transform hover:-translate-y-0.5 cursor-pointer text-sm tracking-wider uppercase"
                >
                  <Phone className="w-5 h-5 text-white" />
                  <span>Kirim Data & Chat WhatsApp Sekarang</span>
                </button>
                <p className="text-[10px] text-zinc-500 text-center mt-3 leading-normal">
                  * Dengan mengklik tombol di atas, Anda menyetujui data Anda dienkripsi secara lokal untuk diformat menjadi pesan chat WA otomatis ke CS Bromo 11 Surabaya.
                </p>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
