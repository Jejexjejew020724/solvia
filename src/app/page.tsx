import Link from "next/link";
import {
  Waves,
  BarChart3,
  ChevronRight,
  Sun,
  ShieldCheck,
  Settings,
  Camera,
  Users,
  GraduationCap,
  Sparkles,
  Leaf,
  Droplets,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-deep_space_blue scroll-smooth">
      {/* 1. PROFESSIONAL NAVBAR */}
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-steel_blue-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-2xl font-black text-yale_blue tracking-tight">
              <Waves className="text-rich_cerulean" size={24} />
              SOLVIA.
            </div>
            <span className="text-[10px] font-bold text-steel_blue-300 uppercase tracking-widest mt-0.5">
              Universitas Sam Ratulangi
            </span>
          </div>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-deep_space_blue text-white text-sm font-bold hover:bg-yale_blue transition-colors shadow-md"
          >
            <BarChart3 size={18} />
            <span className="hidden md:inline">Monitoring Sistem</span>
            <span className="md:hidden">Data</span>
          </Link>
        </div>
      </nav>

      {/* 2. ACADEMIC HERO SECTION */}
      <section className="relative px-6 pt-24 pb-32 max-w-7xl mx-auto border-b border-steel_blue-800 overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 z-10">
            <div className="inline-flex px-3 py-1 bg-light_blue_solvia-900 border border-steel_blue-700 text-rich_cerulean text-xs font-bold uppercase tracking-widest rounded-full">
              PKM-Karsa Cipta 2026
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-deep_space_blue leading-[1.1] tracking-tight">
              Desalinasi Pintar <br />
              Untuk <span className="text-rich_cerulean">Wilayah Pesisir.</span>
            </h1>

            <p className="text-lg lg:text-xl text-steel_blue-200 max-w-2xl leading-relaxed">
              Selamat datang di portal riset SOLVIA. Kami memecahkan krisis air
              bersih menggunakan optik Lensa Fresnel PMMA dan teknologi IoT yang
              sepenuhnya mandiri energi.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href="#informasi"
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-deep_space_blue text-white font-bold hover:bg-yale_blue transition-colors shadow-lg"
              >
                Pelajari Riset <ChevronRight size={18} />
              </a>
              <a
                href="#galeri"
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-steel_blue-300 text-deep_space_blue font-bold hover:bg-light_blue_solvia-900 transition-colors"
              >
                Galeri Alat
              </a>
            </div>
          </div>

          {/* NEW: Welcome Abstract Card (SUDAH WARAS & RAPI) */}
          <div className="w-full max-w-md lg:max-w-lg relative z-10 mx-auto">
            {/* Dekorasi Cahaya Belakang */}
            <div className="absolute inset-0 bg-gradient-to-tr from-rich_cerulean to-sky_blue_light rounded-[2.5rem] blur-2xl opacity-20 transform translate-x-4 translate-y-4"></div>

            <div className="relative bg-white p-12 rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-steel_blue-800/20 text-center flex flex-col items-center justify-center overflow-hidden min-h-[400px]">
              {/* Background Watermarks (Aman tidak bertumpuk dengan teks) */}
              <Sparkles
                className="absolute top-8 left-8 text-sky_blue_light/50 z-0"
                size={56}
                strokeWidth={1}
              />
              <Leaf
                className="absolute bottom-8 right-8 text-sky_blue_light/50 z-0"
                size={56}
                strokeWidth={1}
              />
              {/* Lingkaran Ikon Tengah yang Presisi - CLEAN VERSION */}
              <div className="w-28 h-28 bg-white rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.04)] flex items-center justify-center mb-8 relative z-10 border border-steel_blue-800/10">
                <div className="flex items-center justify-center gap-1">
                  {/* Sun: Di sebelah kiri, sedikit lebih besar */}
                  <Sun
                    className="text-amber-500 animate-[pulse_3s_ease-in-out_infinite]"
                    size={38}
                    strokeWidth={1.5}
                  />

                  {/* Divider tipis vertikal untuk kesan rapi/engineering */}
                  <div className="h-8 w-[1px] bg-steel_blue-800/20 mx-1"></div>

                  {/* Droplets: Di sebelah kanan */}
                  <Droplets
                    className="text-rich_cerulean fill-light_blue_solvia-900"
                    size={32}
                    strokeWidth={2}
                  />
                </div>

                {/* Watermark halus melingkar di luar (Opsional: Memberikan kesan dinamis) */}
                <div className="absolute inset-0 border-2 border-dashed border-sky_blue_light/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
              </div>
              {/* Teks Konten */}
              <h3 className="text-2xl font-black text-deep_space_blue mb-4 relative z-10">
                Inovasi Tepat Guna
              </h3>
              <p className="text-steel_blue-200 font-medium leading-relaxed relative z-10 px-2">
                SOLVIA dirancang khusus untuk menjembatani kebutuhan air bersih
                dan kelestarian lingkungan pesisir di Sulawesi Utara.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INFORMASI PROJECT */}
      <section id="informasi" className="py-24 bg-light_blue_solvia-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6 bg-white p-8 rounded-3xl shadow-sm border border-steel_blue-800">
              <h2 className="text-3xl font-black text-deep_space_blue">
                Urgensi Riset
              </h2>
              <div className="h-1.5 w-16 bg-rich_cerulean rounded-full"></div>
              <p className="text-steel_blue-200 leading-relaxed text-justify">
                Pulau Bunaken sebagai destinasi wisata internasional menghadapi
                masalah klasik:{" "}
                <strong className="text-deep_space_blue">
                  intrusi air laut pada sumur warga
                </strong>
                . Masyarakat pesisir terpaksa bergantung pada suplai air dari
                daratan utama yang mahal dan tidak efisien secara logistik.
              </p>
            </div>
            <div className="space-y-6 bg-white p-8 rounded-3xl shadow-sm border border-steel_blue-800">
              <h2 className="text-3xl font-black text-deep_space_blue">
                Pendekatan SOLVIA
              </h2>
              <div className="h-1.5 w-16 bg-rich_cerulean rounded-full"></div>
              <p className="text-steel_blue-200 leading-relaxed text-justify">
                Kami merancang sistem desalinasi pasif yang memaksimalkan{" "}
                <strong className="text-deep_space_blue">
                  Direct Solar Radiation
                </strong>{" "}
                menggunakan optik Fresnel. Dibandingkan sistem Reverse Osmosis
                (RO) yang memakan listrik besar, SOLVIA sepenuhnya mandiri
                energi (Off-Grid) dan minim perawatan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GALERI DOKUMENTASI */}
      <section
        id="galeri"
        className="py-24 bg-white border-y border-steel_blue-800"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-deep_space_blue mb-4">
              Dokumentasi Pelaksanaan
            </h2>
            <p className="text-steel_blue-200">
              Dari fabrikasi purwarupa hingga implementasi nyata di masyarakat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Fabrikasi Chamber Buis Beton",
                desc: "Pelapisan Epoxy Hitam dan insulasi thermal Glass Wool.",
              },
              {
                title: "Instalasi Optik Akrilik",
                desc: "Pemasangan Lensa Fresnel PMMA & Vacuum Seal Cover.",
              },
              {
                title: "Kalibrasi Sensor IoT",
                desc: "Pengujian akurasi DS18B20 dan transmisi data telemetri.",
              },
              {
                title: "Uji Coba Lapangan",
                desc: "Implementasi alat secara langsung di pesisir Bunaken.",
              },
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="w-full aspect-[4/3] bg-light_blue_solvia-900 border border-steel_blue-700 rounded-2xl flex items-center justify-center text-steel_blue-400 mb-4 overflow-hidden relative group-hover:shadow-lg transition-all duration-300">
                  <div className="absolute inset-0 bg-yale_blue/0 group-hover:bg-yale_blue/5 transition-colors z-10"></div>
                  <div className="flex flex-col items-center gap-2 group-hover:scale-110 transition-transform duration-500">
                    <Camera size={32} className="text-steel_blue-300" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-steel_blue-300">
                      Foto {i + 1}
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-deep_space_blue text-base group-hover:text-rich_cerulean transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-sm text-steel_blue-200 mt-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECHNICAL SPECIFICATIONS */}
      <section className="py-24 bg-light_blue_solvia-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-black text-deep_space_blue mb-16 text-center">
            Spesifikasi Purwarupa Utama
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white border border-steel_blue-800 shadow-sm hover:-translate-y-2 transition-transform duration-300">
              <Sun className="text-rich_cerulean mb-6" size={32} />
              <h3 className="text-xl font-bold text-deep_space_blue mb-3">
                Sistem Optik Termal
              </h3>
              <p className="text-steel_blue-200 text-sm leading-relaxed">
                Lensa Fresnel PMMA 30x30cm (F.L 330mm) dipadukan dengan penutup
                akrilik miring 30 derajat untuk mempercepat kondensasi uap air.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-steel_blue-800 shadow-sm hover:-translate-y-2 transition-transform duration-300">
              <ShieldCheck className="text-rich_cerulean mb-6" size={32} />
              <h3 className="text-xl font-bold text-deep_space_blue mb-3">
                Chamber Evaporasi
              </h3>
              <p className="text-steel_blue-200 text-sm leading-relaxed">
                Buis beton 50x50cm berlapis Epoxy Food Grade hitam tahan panas,
                dililit dengan insulasi Glass Wool untuk mencegah heat loss.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-white border border-steel_blue-800 shadow-sm hover:-translate-y-2 transition-transform duration-300">
              <Settings className="text-rich_cerulean mb-6" size={32} />
              <h3 className="text-xl font-bold text-deep_space_blue mb-3">
                Telemetri Real-Time
              </h3>
              <p className="text-steel_blue-200 text-sm leading-relaxed">
                Mikrokontroler ESP32 membaca sensor suhu DS18B20 presisi tinggi,
                terhubung ke *dashboard web* Next.js via protokol MQTT.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TIM PENELITI */}
      <section className="py-24 bg-white border-t border-steel_blue-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-deep_space_blue mb-16">
            Tim Pengusul PKM-KC
          </h2>

          {/* DOSEN PEMBIMBING */}
          <div className="flex justify-center mb-16 relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-steel_blue-800 -z-10"></div>
            <div className="flex flex-col items-center bg-white px-8">
              <div className="w-36 h-36 rounded-full bg-light_blue_solvia-900 border-[6px] border-white shadow-xl mb-4 flex items-center justify-center overflow-hidden">
                <GraduationCap size={48} className="text-steel_blue-300" />
              </div>
              <h4 className="font-bold text-deep_space_blue text-xl mt-2">
                Eric Alfonsius Lenak, S.Kom., M.Kom.
              </h4>
              <span className="px-4 py-1 mt-2 rounded-full bg-deep_space_blue text-white text-[10px] font-bold uppercase tracking-widest">
                Dosen Pembimbing
              </span>
              <p className="text-xs text-steel_blue-200 mt-3 font-medium">
                Universitas Sam Ratulangi
              </p>
            </div>
          </div>

          {/* 5 MAHASISWA */}
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-16 mt-8 max-w-5xl mx-auto">
            {/* Lead (Kamu) */}
            <div className="flex flex-col items-center w-[250px]">
              <div className="w-32 h-32 rounded-full bg-light_blue_solvia-900 border-4 border-steel_blue-800 shadow-lg mb-4 flex items-center justify-center overflow-hidden relative group">
                <Users
                  size={40}
                  className="text-steel_blue-300 group-hover:scale-110 transition-transform"
                />
              </div>
              <h4 className="font-bold text-deep_space_blue text-lg text-center">
                Chelsea S.E Paduli
              </h4>
              <p className="text-sm font-bold text-rich_cerulean uppercase tracking-wider mt-1">
                Project Lead
              </p>
              <p className="text-xs text-steel_blue-200 mt-2">
                Sistem Informasi 2023
              </p>
            </div>

            {/* Anggota 2 */}
            <div className="flex flex-col items-center w-[250px]">
              <div className="w-32 h-32 rounded-full bg-light_blue_solvia-900 border-4 border-steel_blue-800 shadow-lg mb-4 flex items-center justify-center overflow-hidden relative group">
                <Users
                  size={40}
                  className="text-steel_blue-300 group-hover:scale-110 transition-transform"
                />
              </div>
              <h4 className="font-bold text-deep_space_blue text-lg text-center">
                Kevin D. Momongan
              </h4>
              <p className="text-sm font-bold text-rich_cerulean uppercase tracking-wider mt-1">
                Anggota
              </p>
              <p className="text-xs text-steel_blue-200 mt-2">
                Sistem Informasi 2023
              </p>
            </div>

            {/* Anggota 3 */}
            <div className="flex flex-col items-center w-[250px]">
              <div className="w-32 h-32 rounded-full bg-light_blue_solvia-900 border-4 border-steel_blue-800 shadow-lg mb-4 flex items-center justify-center overflow-hidden relative group">
                <Users
                  size={40}
                  className="text-steel_blue-300 group-hover:scale-110 transition-transform"
                />
              </div>
              <h4 className="font-bold text-deep_space_blue text-lg text-center">
                Jeremia D.A Paduli
              </h4>
              <p className="text-sm font-bold text-rich_cerulean uppercase tracking-wider mt-1">
                Anggota
              </p>
              <p className="text-xs text-steel_blue-200 mt-2">
                Teknik Informatika 2023
              </p>
            </div>

            {/* Anggota 4 */}
            <div className="flex flex-col items-center w-[250px]">
              <div className="w-32 h-32 rounded-full bg-light_blue_solvia-900 border-4 border-steel_blue-800 shadow-lg mb-4 flex items-center justify-center overflow-hidden relative group">
                <Users
                  size={40}
                  className="text-steel_blue-300 group-hover:scale-110 transition-transform"
                />
              </div>
              <h4 className="font-bold text-deep_space_blue text-lg text-center">
                Clarissa S.N Maramis
              </h4>
              <p className="text-sm font-bold text-rich_cerulean uppercase tracking-wider mt-1">
                Anggota
              </p>
              <p className="text-xs text-steel_blue-200 mt-2">
                Teknik Informatika 2023
              </p>
            </div>

            {/* Anggota 5 */}
            <div className="flex flex-col items-center w-[250px]">
              <div className="w-32 h-32 rounded-full bg-light_blue_solvia-900 border-4 border-steel_blue-800 shadow-lg mb-4 flex items-center justify-center overflow-hidden relative group">
                <Users
                  size={40}
                  className="text-steel_blue-300 group-hover:scale-110 transition-transform"
                />
              </div>
              <h4 className="font-bold text-deep_space_blue text-lg text-center">
                Januar F. Anthonie
              </h4>
              <p className="text-sm font-bold text-rich_cerulean uppercase tracking-wider mt-1">
                Anggota
              </p>
              <p className="text-xs text-steel_blue-200 mt-2">
                Sistem Informasi 2024
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 bg-deep_space_blue text-center px-6">
        <p className="text-sm font-medium text-steel_blue-800 mb-2">
          &copy; 2026 Tim PKM-KC SOLVIA.
        </p>
        <p className="text-[10px] text-steel_blue-400 uppercase tracking-widest">
          Program Studi Sistem informasi X Teknik Informatika - Universitas Sam
          Ratulangi
        </p>
      </footer>
    </div>
  );
}
