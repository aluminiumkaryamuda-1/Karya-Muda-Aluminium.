'use client';
import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  CheckCircle, 
  Award, 
  Settings, 
  Clock, 
  ShieldCheck, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Search,
  ChevronRight,
  X
} from 'lucide-react';

export default function Home() {
  const WA_NUMBER = "6282346692747";
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleWhatsAppOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const text = `Halo KARYA MUDA ALUMINIUM,%0A%0ASaya tertarik untuk meminta penawaran harga:%0ANama: ${formData.get('nama')}%0AWhatsApp: ${formData.get('whatsapp')}%0AAlamat: ${formData.get('alamat')}%0AJenis Produk: ${formData.get('produk')}%0AUkuran Produk: ${formData.get('ukuran')}%0ADeskripsi Kebutuhan: ${formData.get('detail')}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, '_blank');
  };

  const produkData = [
    { title: "Lemari Aluminium", category: "Lemari Aluminium", desc: "Lemari aluminium tahan rayap, tahan air, awet, dan mudah dibersihkan.", image: "/images/WhatsApp Image 2026-08-03 at 11.08.30 (1).jpeg" },
    { title: "Kitchen Set Aluminium", category: "Kitchen Set", desc: "Kitchen set modern dengan desain custom sesuai kebutuhan dan ukuran ruangan.", image: "/images/WhatsApp Image 2026-08-03 at 11.08.30.jpeg" },
    { title: "Kusen Pintu Aluminium", category: "Kusen Pintu", desc: "Kusen berkualitas tinggi dengan ketahanan maksimal terhadap cuaca dan kelembapan.", image: "/images/WhatsApp Image 2026-08-03 at 11.08.31 (1).jpeg" },
    { title: "Kusen Jendela Aluminium", category: "Kusen Jendela", desc: "Desain elegan dan kuat untuk berbagai konsep bangunan modern.", image: "/images/WhatsApp Image 2026-08-03 at 11.08.31.jpeg" },
    { title: "Partisi Aluminium", category: "Pekerjaan Custom", desc: "Solusi pembatas ruangan modern untuk estetika dan privasi rumah maupun kantor.", image: "/images/WhatsApp Image 2026-08-03 at 11.08.32 (1).jpeg" },
    { title: "Produk Custom Aluminium", category: "Pekerjaan Custom", desc: "Menerima berbagai pesanan aluminium sesuai desain, ukuran, dan kebutuhan pelanggan.", image: "/images/WhatsApp Image 2026-08-03 at 11.08.32.jpeg" }
  ];

  const filteredProduk = produkData.filter(prod => {
    const matchesSearch = prod.title.toLowerCase().includes(searchQuery.toLowerCase()) || prod.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'Semua' || prod.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-[#D6DBDF]">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#0B4DBA] text-white rounded-xl flex items-center justify-center font-heading font-extrabold text-2xl shadow-md">
              KM
            </div>
            <div>
              <span className="font-heading font-bold text-xl text-[#0B4DBA] tracking-tight block">KARYA MUDA</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 block font-semibold">Aluminium Specialist</span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 font-medium text-slate-700">
            <a href="#hero" className="hover:text-[#0B4DBA] transition-colors">Beranda</a>
            <a href="#tentang" className="hover:text-[#0B4DBA] transition-colors">Tentang Kami</a>
            <a href="#katalog" className="hover:text-[#0B4DBA] transition-colors">Katalog Produk</a>
            <a href="#keunggulan" className="hover:text-[#0B4DBA] transition-colors">Keunggulan</a>
            <a href="#alur" className="hover:text-[#0B4DBA] transition-colors">Alur Kerja</a>
            <a href="#penawaran" className="hover:text-[#0B4DBA] transition-colors">Minta Penawaran</a>
          </div>

          <a href={`https://wa.me/${WA_NUMBER}`} className="bg-[#0B4DBA] text-white px-6 py-2.5 rounded-lg hover:bg-blue-800 transition-all font-semibold shadow-md flex items-center gap-2 text-sm">
            <Phone size={16} /> Konsultasi Gratis
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="hero" className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-gradient-to-br from-[#0B4DBA] to-[#1a5ecb] text-white">
        <div className="absolute inset-0 opacity-15 bg-cover bg-center" style={{ backgroundImage: "url('/images/ALUMINIUM_20260803_122501_0000.jpg')" }} />
        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block bg-[#5DADE2]/20 border border-[#5DADE2]/40 text-[#5DADE2] font-semibold text-xs tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
              Premium & Professional Contractor
            </span>
            <h1 className="font-heading text-4xl lg:text-6xl font-extrabold leading-tight mb-6">
              KARYA MUDA ALUMINIUM
            </h1>
            <p className="text-xl lg:text-2xl font-medium text-[#F4C542] mb-4">
              "Solusi Aluminium Modern untuk Hunian dan Bisnis Anda"
            </p>
            <p className="text-base lg:text-lg mb-8 text-blue-100 font-light leading-relaxed max-w-xl">
              Melayani pembuatan dan pemasangan berbagai produk aluminium berkualitas dengan desain modern, pengerjaan presisi, dan harga kompetitif untuk area Kabupaten Bombana dan sekitarnya.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#penawaran" className="bg-[#F4C542] text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-yellow-400 transition-all shadow-lg transform hover:-translate-y-0.5">
                Dapatkan Penawaran Harga
              </a>
              <a href="#katalog" className="border-2 border-white/80 text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-[#0B4DBA] transition-all">
                Lihat Katalog Produk
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="border-4 border-white/20 rounded-2xl overflow-hidden shadow-2xl bg-white/5 p-3 backdrop-blur-sm">
              <img src="/images/KARYA MUDA BALIHO.png" alt="Karya Muda Aluminium Banner" className="w-full h-auto rounded-xl object-cover" />
            </div>
          </div>
        </div>

        {/* COUNTER METRICS */}
        <div className="container mx-auto px-6 mt-16 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-xl">
            {[
              { label: "Produk Selesai", value: "500+" },
              { label: "Pelanggan Puas", value: "100+" },
              { label: "Tahun Pengalaman", value: "5+ Tahun" },
              { label: "Area Layanan", value: "Seluruh Bombana" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl lg:text-4xl font-heading font-extrabold text-[#F4C542] mb-1">{stat.value}</div>
                <div className="text-xs lg:text-sm text-blue-100 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TENTANG PERUSAHAAN */}
      <section id="tentang" className="py-24 bg-[#FAFBFD]">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-8 h-1 bg-[#0B4DBA] rounded-full"></span>
              <span className="text-sm font-bold uppercase tracking-wider text-[#0B4DBA]">Tentang Perusahaan</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900">
              Mengutamakan Kualitas Material & Kepuasan Pelanggan
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              Karya Muda Aluminium merupakan usaha yang bergerak di bidang produksi dan pemasangan produk aluminium untuk kebutuhan rumah tinggal, perkantoran, toko, sekolah, dan bangunan komersial. Kami mengutamakan kualitas material, ketelitian pengerjaan, serta kepuasan pelanggan dalam setiap proyek yang kami kerjakan.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
                <span className="block text-xs font-semibold uppercase text-slate-400 mb-1">Workshop</span>
                <span className="text-xs text-slate-700 font-medium">Proses Produksi Mandiri</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
                <span className="block text-xs font-semibold uppercase text-slate-400 mb-1">Material</span>
                <span className="text-xs text-slate-700 font-medium">Aluminium Solid & Tebal</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm text-center">
                <span className="block text-xs font-semibold uppercase text-slate-400 mb-1">Instalasi</span>
                <span className="text-xs text-slate-700 font-medium">Rapi & Presisi Tinggi</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img src="/images/WhatsApp Image 2026-08-03 at 11.08.30 (1).jpeg" alt="Workshop" className="w-full h-48 object-cover rounded-xl shadow-md border border-slate-100" />
              <img src="/images/WhatsApp Image 2026-08-03 at 11.08.31.jpeg" alt="Pemasangan" className="w-full h-64 object-cover rounded-xl shadow-md border border-slate-100" />
            </div>
            <div className="space-y-4 pt-8">
              <img src="/images/WhatsApp Image 2026-08-03 at 11.08.30.jpeg" alt="Produksi" className="w-full h-64 object-cover rounded-xl shadow-md border border-slate-100" />
              <img src="/images/WhatsApp Image 2026-08-03 at 11.08.32.jpeg" alt="Detail" className="w-full h-48 object-cover rounded-xl shadow-md border border-slate-100" />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUK UNGGULAN & PORTFOLIO */}
      <section id="katalog" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Katalog Produk & Portofolio</h2>
            <p className="text-slate-500 text-sm">Gunakan fitur filter dan pencarian untuk menemukan jenis produk aluminium spesifik yang sesuai dengan kebutuhan arsitektural properti Anda.</p>
            
            {/* Search Box */}
            <div className="mt-6 relative max-w-md mx-auto">
              <input 
                type="text"
                placeholder="Cari produk (misal: Lemari, Kitchen Set)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0B4DBA] text-sm"
              />
              <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {['Semua', 'Lemari Aluminium', 'Kitchen Set', 'Kusen Pintu', 'Kusen Jendela', 'Pekerjaan Custom'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeFilter === filter ? 'bg-[#0B4DBA] text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProduk.map((prod, i) => (
              <div key={i} className="group border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 bg-white">
                <div className="relative h-72 bg-slate-100 overflow-hidden cursor-pointer" onClick={() => setSelectedImage(prod.image)}>
                  <img src={prod.image} alt={prod.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                    Klik untuk Memperbesar Gallery
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-[10px] uppercase font-bold text-[#5DADE2] tracking-wider block mb-1">{prod.category}</span>
                  <h3 className="font-heading font-bold text-lg mb-2 text-slate-900">{prod.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-6">{prod.desc}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                    <span className="text-[11px] font-semibold text-slate-400">Premium Grade</span>
                    <a href={`https://wa.me/${WA_NUMBER}?text=Saya ingin bertanya mengenai produk ${prod.title}`} className="bg-[#0B4DBA]/5 text-[#0B4DBA] hover:bg-[#0B4DBA] hover:text-white px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1">
                      Konsultasi Desain <ChevronRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KEUNGGULAN KAMI */}
      <section id="keunggulan" className="py-24 bg-[#0B4DBA] text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-blue-100 text-sm">Kombinasi material superior dan dedikasi teknisi berpengalaman menjamin kepuasan Anda.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "Material Berkualitas", desc: "Menggunakan aluminium pilihan dengan daya tahan tinggi terhadap karat, rayap, dan cuaca ekstrem." },
              { icon: Settings, title: "Pengerjaan Presisi", desc: "Dikerjakan oleh tenaga teknis berpengalaman yang menjamin kerapian sudut dan ketepatan ukuran." },
              { icon: ShieldCheck, title: "Desain Custom", desc: "Melayani perancangan desain secara fleksibel dan fungsional sesuai kebutuhan ruangan bangunan pelanggan." },
              { icon: CheckCircle, title: "Harga Kompetitif", desc: "Penawaran harga yang transparan, rasional, dan kompetitif sesuai dengan spek material pilihan." },
              { icon: Clock, title: "Garansi Pengerjaan", desc: "Memberikan jaminan kualitas hasil pekerjaan pasca pemasangan demi ketenangan pikiran Anda." },
              { icon: MessageCircle, title: "Konsultasi Gratis", desc: "Membantu pelanggan menentukan pilihan desain, estimasi ketebalan profil, dan anggaran terbaik." }
            ].map((item, i) => {
              const IconComp = item.icon;
              return (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm hover:bg-white/10 transition-all">
                  <div className="w-12 h-12 bg-[#F4C542] text-slate-900 rounded-xl flex items-center justify-center mb-4 font-bold shadow-md">
                    <IconComp size={24} />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2 text-[#F4C542]">{item.title}</h3>
                  <p className="text-blue-100 text-xs leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ALUR PEMESANAN */}
      <section id="alur" className="py-24 bg-[#FAFBFD]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Alur Kerja Pemasangan</h2>
            <p className="text-slate-500 text-sm">Proses sistematis kami dari tahap awal hingga serah terima proyek berjalan lancar.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              { step: "01", title: "Konsultasi Awal", desc: "Diskusi kebutuhan produk dan estimasi awal." },
              { step: "02", title: "Survey Lokasi", desc: "Pengukuran presisi ke lokasi proyek Anda." },
              { step: "03", title: "Perencanaan Desain", desc: "Penyusunan gambar kerja & desain custom." },
              { step: "04", title: "Penawaran Harga", desc: "Rincian biaya transparan disetujui bersama." },
              { step: "05", title: "Produksi Workshop", desc: "Perakitan produk menggunakan alat standar presisi." },
              { step: "06", title: "Instalasi Proyek", desc: "Pemasangan rapi di lokasi oleh teknisi senior." },
              { step: "07", title: "Quality Control", desc: "Pengecekan fungsi engsel, kerapian, dan kekuatan." },
              { step: "08", title: "Serah Terima", desc: "Proyek selesai sempurna diserahkan kepada konsumen." }
            ].map((item, i) => (
              <div key={i} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm relative overflow-hidden group hover:border-[#0B4DBA] transition-all">
                <span className="absolute -right-2 -top-2 text-5xl font-heading font-black text-slate-50 group-hover:text-blue-50 transition-colors z-0">{item.step}</span>
                <div className="relative z-10">
                  <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD GENERATION FORM */}
      <section id="penawaran" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-gradient-to-br from-[#0B4DBA] to-[#1651b7] rounded-3xl p-8 md:p-12 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 bg-cover bg-center" style={{ backgroundImage: "url('/images/ALUMINIUM_20260803_122501_0000.jpg')" }} />
            <div className="relative z-10">
              <div className="text-center max-w-xl mx-auto mb-10">
                <h2 className="font-heading text-3xl font-bold mb-4">Dapatkan Penawaran Harga Sekarang</h2>
                <p className="text-blue-100 text-sm">Isi formulir kebutuhan spesifikasi di bawah ini untuk langsung terhubung ke sistem administrasi WhatsApp kami.</p>
              </div>

              <form onSubmit={handleWhatsAppOrder} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue-100">Nama Lengkap</label>
                    <input required name="nama" type="text" placeholder="Masukkan nama Anda" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-[#F4C542] focus:bg-white/20 outline-none text-white text-sm transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue-100">Nomor WhatsApp</label>
                    <input required name="whatsapp" type="tel" placeholder="Contoh: 082346692747" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-[#F4C542] focus:bg-white/20 outline-none text-white text-sm transition-all" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue-100">Alamat Pemasangan</label>
                    <input required name="alamat" type="text" placeholder="Kecamatan / Lokasi di Bombana" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-[#F4C542] focus:bg-white/20 outline-none text-white text-sm transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue-100">Jenis Produk Aluminium</label>
                    <select required name="produk" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-[#F4C542] focus:bg-white/20 outline-none text-white text-sm transition-all">
                      <option value="Lemari Aluminium" className="text-slate-900">Lemari Aluminium</option>
                      <option value="Kitchen Set Aluminium" className="text-slate-900">Kitchen Set Aluminium</option>
                      <option value="Kusen Pintu Aluminium" className="text-slate-900">Kusen Pintu Aluminium</option>
                      <option value="Kusen Jendela Aluminium" className="text-slate-900">Kusen Jendela Aluminium</option>
                      <option value="Partisi Aluminium" className="text-slate-900">Partisi Aluminium</option>
                      <option value="Pesanan Custom Lainnya" className="text-slate-900">Pesanan Custom</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue-100">Estimasi Ukuran (Optional)</label>
                    <input name="ukuran" type="text" placeholder="Contoh: 2x3 meter atau Sesuai Survey" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-[#F4C542] focus:bg-white/20 outline-none text-white text-sm transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue-100">Deskripsi Tambahan / Foto Referensi</label>
                    <input name="detail" type="text" placeholder="Warna aluminium cokelat/putih/silver..." className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:border-[#F4C542] focus:bg-white/20 outline-none text-white text-sm transition-all" />
                  </div>
                </div>

                <button type="submit" className="w-full bg-[#F4C542] text-slate-900 font-extrabold text-base py-4 rounded-xl hover:bg-yellow-400 transition-all flex justify-center items-center gap-2 shadow-xl transform hover:-translate-y-0.5">
                  <MessageCircle size={20} />
                  Kirim Data Permintaan & Minta Penawaran
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* LOKASI USAHA & KONTAK */}
      <section className="py-24 bg-[#FAFBFD] border-t border-slate-100">
        <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-heading text-2xl font-bold text-slate-900">Detail Operasional & Kontak</h3>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <MapPin className="text-[#0B4DBA] shrink-0 mt-1" size={20} />
                <div>
                  <h5 className="font-bold text-sm text-slate-800">Alamat Lengkap Workshop</h5>
                  <p className="text-slate-600 text-xs leading-relaxed">Mattirowalie, Depan Masjid Nurul Falah, Kecamatan Poleang, Kabupaten Bombana, Sulawesi Tenggara</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Clock className="text-[#0B4DBA] shrink-0 mt-1" size={20} />
                <div>
                  <h5 className="font-bold text-sm text-slate-800">Jam Operasional</h5>
                  <p className="text-slate-600 text-xs">Senin - Sabtu: 08:00 - 17:00 WITA<br />Minggu: Perjanjian / Libur</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Phone className="text-[#0B4DBA] shrink-0 mt-1" size={20} />
                <div>
                  <h5 className="font-bold text-sm text-slate-800">WhatsApp Admin</h5>
                  <p className="text-slate-600 text-xs">0823-4669-2747</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 h-80 bg-slate-200 rounded-2xl overflow-hidden relative shadow-inner border border-slate-100">
            <iframe 
              src="https://maps.google.com/maps?q=Masjid%20Nurul%20Falah%20Poleang%20Bombana&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              className="w-full h-full border-0" 
              allowFullScreen={true} 
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <span className="font-heading font-extrabold text-xl text-white block">KARYA MUDA ALUMINIUM</span>
            <p className="text-xs leading-relaxed">Penyedia solusi material aluminium premium dengan rancangan arsitektural presisi dan daya tahan jangka panjang.</p>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Navigasi Cepat</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-white transition-colors">Beranda Utama</a></li>
              <li><a href="#tentang" className="hover:text-white transition-colors">Profil Usaha</a></li>
              <li><a href="#katalog" className="hover:text-white transition-colors">Katalog & Galeri</a></li>
              <li><a href="#penawaran" className="hover:text-white transition-colors">Formulir Penawaran</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Produk Manufaktur</h5>
            <ul className="space-y-2 text-xs">
              <li>Lemari Kaca Aluminium</li>
              <li>Kitchen Set Custom</li>
              <li>Kusen Jendela & Pintu</li>
              <li>Partisi Ruang Komersial</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Social Media</h5>
            <div className="flex gap-3 text-xs">
              <a href="https://www.instagram.com/karya.mudaaluminium_23" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white transition-colors">
                <Instagram size={16} /> @karya.mudaaluminium_23
              </a>
            </div>
            <div className="flex gap-3 text-xs mt-2">
              <a href="#" className="flex items-center gap-1 hover:text-white transition-colors">
                <Facebook size={16} /> Eki Pratama (Facebook)
              </a>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-center text-xs">
          © {new Date().getFullYear()} KARYA MUDA ALUMINIUM. All Rights Reserved. Designed for High-Conversion Architecture.
        </div>
      </footer>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-zoom-out" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-4xl max-h-full">
            <img src={selectedImage} alt="Preview" className="max-w-full max-h-[85vh] object-contain rounded-lg" />
            <button className="absolute -top-10 right-0 text-white font-bold text-sm flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-lg" onClick={() => setSelectedImage(null)}>
              <X size={16} /> Tutup
            </button>
          </div>
        </div>
      )}

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href={`https://wa.me/${WA_NUMBER}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center justify-center border-2 border-white"
        aria-label="Hubungi WhatsApp Perusahaan"
      >
        <MessageCircle size={28} />
      </a>
    </main>
  );
}
