"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  ThermometerSun,
  Zap,
  Droplets,
  ChevronDown,
  Info,
  Lightbulb,
  Image as ImageIcon,
} from "lucide-react";

// Data Edukasi Interaktif beserta Link Gambar dari Wikimedia Commons
const panduanData = {
  termal: [
    {
      id: "celsius",
      satuan: "Derajat Celsius (°C)",
      definisi:
        "Satuan ukur untuk suhu atau temperatur. Didasarkan pada titik beku air (0°C) dan titik didih air (100°C) pada tekanan atmosfer standar.",
      solvia:
        "Sensor DS18B20 pada SOLVIA mengukur suhu di titik fokus lensa. Target optimal untuk penguapan cepat adalah di atas 85°C.",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Thermometer_CF.svg/300px-Thermometer_CF.svg.png",
      caption: "Ilustrasi Skala Celsius vs Fahrenheit.",
    },
    {
      id: "irradiance",
      satuan: "Irradiance (W/m²)",
      definisi:
        "Ukuran daya radiasi matahari yang jatuh pada satu meter persegi permukaan bumi. Diukur dalam Watt per meter persegi (W/m²).",
      solvia:
        "Semakin tinggi angka ini (cuaca terik/tanpa awan), semakin banyak energi yang difokuskan lensa Fresnel untuk memanaskan air.",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Solar_irradiance_spectrum_1992.gif/400px-Solar_irradiance_spectrum_1992.gif",
      caption: "Grafik Spektrum Radiasi Matahari (AM1.5).",
    },
  ],
  elektrikal: [
    {
      id: "voltase",
      satuan: "Voltase (V) & Hukum Ohm",
      definisi:
        'Tegangan listrik (V). Sesuai Hukum Ohm, tegangan adalah hasil kali antara Arus (I) dan Hambatan (R). Ibarat "tekanan" air dalam pipa.',
      solvia:
        "SOLVIA menggunakan sistem DC 12 Volt. Jika indikator menunjukkan di bawah 11.5V, artinya kapasitas aki (Baterai VRLA) sudah menipis.",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Ohm%27s_Law_Triangle.svg/400px-Ohm%27s_Law_Triangle.svg.png",
      caption: "Segitiga Formula Hukum Ohm (V = I × R).",
    },
    {
      id: "wattpeak",
      satuan: "Watt-peak (Wp)",
      definisi:
        "Daya output maksimum yang dapat dihasilkan oleh panel surya di bawah Standar Kondisi Uji (STC: 1000 W/m² radiasi, suhu sel 25°C).",
      solvia:
        "Panel surya SOLVIA berkapasitas 50Wp, cukup untuk menyuplai mikrokontroler IoT dan memompa air secara berkala.",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Solar_cell_current-voltage_characteristics.svg/400px-Solar_cell_current-voltage_characteristics.svg.png",
      caption: "Kurva Karakteristik Arus-Tegangan (I-V) Panel Surya.",
    },
  ],
  fluida: [
    {
      id: "debit",
      satuan: "Debit Air (Liter/Jam)",
      definisi:
        "Satuan debit (Q) yang menunjukkan volume fluida (V) yang mengalir per satuan waktu (t). Dirumuskan secara matematis sebagai Q = V/t.",
      solvia:
        "Ini adalah indikator produktivitas utama SOLVIA. Menunjukkan berapa liter air bersih (distilat) yang berhasil dikumpulkan dalam satu jam.",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Discharge_pipe.svg/400px-Discharge_pipe.svg.png",
      caption: "Ilustrasi Debit (Discharge) pada aliran penampang.",
    },
    {
      id: "tds",
      satuan: "Total Dissolved Solids (TDS)",
      definisi:
        "Jumlah partikel padat terlarut dalam air (satuan ppm). Standar air minum WHO biasanya mensyaratkan TDS di bawah 300 ppm.",
      solvia:
        "Air payau Bunaken memiliki TDS tinggi. Setelah proses evaporasi surya di alat SOLVIA, target TDS air distilat adalah 0-50 ppm (sangat murni).",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/TDS_meter_testing_tap_water.jpg/400px-TDS_meter_testing_tap_water.jpg",
      caption: "Pengukuran Kualitas Air Menggunakan TDS Meter Digital.",
    },
  ],
};

type Kategori = "termal" | "elektrikal" | "fluida";

export default function PanduanPage() {
  const [activeTab, setActiveTab] = useState<Kategori>("termal");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    if (expandedId === id) setExpandedId(null);
    else setExpandedId(id);
  };

  return (
    <div className="min-h-screen bg-light_blue_solvia-900 font-sans text-deep_space_blue">
      {/* 1. TOP NAVBAR (Mode Kembali) */}
      <nav className="bg-white border-b border-steel_blue-800 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
          <Link
            href="/dashboard"
            className="text-steel_blue-200 hover:text-rich_cerulean transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={20} />{" "}
            <span className="text-sm font-bold">Kembali ke Dashboard</span>
          </Link>
          <div className="h-6 w-[1px] bg-steel_blue-800"></div>
          <h1 className="text-xl font-black text-deep_space_blue flex items-center gap-2">
            <BookOpen className="text-rich_cerulean" /> Pusat Edukasi &
            Glosarium
          </h1>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Header Edukasi */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-steel_blue-800 rounded-full text-rich_cerulean text-sm font-bold mb-6 shadow-sm">
            <Lightbulb size={18} /> Panduan Interaktif
          </div>
          <h2 className="text-4xl font-black text-deep_space_blue mb-4">
            Memahami Parameter Sistem
          </h2>
          <p className="text-steel_blue-200 leading-relaxed max-w-2xl mx-auto">
            Pelajari satuan teknis, formula, dan istilah fisika yang digunakan
            pada alat SOLVIA agar Anda dapat menganalisis data secara akademis.
          </p>
        </div>

        {/* 2. TAB NAVIGATION */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={() => {
              setActiveTab("termal");
              setExpandedId(null);
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "termal" ? "bg-deep_space_blue text-white shadow-md scale-105" : "bg-white text-steel_blue-300 border border-steel_blue-800 hover:border-rich_cerulean"}`}
          >
            <ThermometerSun size={20} /> Termodinamika & Suhu
          </button>
          <button
            onClick={() => {
              setActiveTab("elektrikal");
              setExpandedId(null);
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "elektrikal" ? "bg-deep_space_blue text-white shadow-md scale-105" : "bg-white text-steel_blue-300 border border-steel_blue-800 hover:border-rich_cerulean"}`}
          >
            <Zap size={20} /> Elektrikal & Surya
          </button>
          <button
            onClick={() => {
              setActiveTab("fluida");
              setExpandedId(null);
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === "fluida" ? "bg-deep_space_blue text-white shadow-md scale-105" : "bg-white text-steel_blue-300 border border-steel_blue-800 hover:border-rich_cerulean"}`}
          >
            <Droplets size={20} /> Dinamika Fluida
          </button>
        </div>

        {/* 3. INTERACTIVE CARDS CONTENT */}
        <div className="space-y-4">
          {panduanData[activeTab].map((item) => (
            <div
              key={item.id}
              className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md ${expandedId === item.id ? "border-rich_cerulean" : "border-steel_blue-800"}`}
            >
              {/* Card Header (Clickable) */}
              <button
                onClick={() => toggleExpand(item.id)}
                className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none"
              >
                <h3
                  className={`text-lg font-black transition-colors ${expandedId === item.id ? "text-rich_cerulean" : "text-deep_space_blue"}`}
                >
                  {item.satuan}
                </h3>
                <ChevronDown
                  className={`text-steel_blue-300 transition-transform duration-300 ${expandedId === item.id ? "rotate-180 text-rich_cerulean" : ""}`}
                  size={24}
                />
              </button>

              {/* Card Body (Expandable Content) */}
              <div
                className={`transition-all duration-700 ease-in-out overflow-hidden ${expandedId === item.id ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}
              >
                <div className="px-6 pb-6 pt-2 border-t border-steel_blue-800/50 flex flex-col md:flex-row gap-8 items-start">
                  {/* Kolom Teks Kiri */}
                  <div className="flex-1">
                    <div className="flex gap-4 items-start mb-6">
                      <Info
                        className="text-steel_blue-300 shrink-0 mt-1"
                        size={20}
                      />
                      <p className="text-steel_blue-200 leading-relaxed text-sm">
                        <strong className="text-deep_space_blue block mb-1">
                          Definisi Akademis:{" "}
                        </strong>
                        {item.definisi}
                      </p>
                    </div>
                    <div className="bg-light_blue_solvia-900 p-5 rounded-xl border border-steel_blue-800">
                      <p className="text-sm text-deep_space_blue leading-relaxed font-medium">
                        <span className="flex items-center gap-2 text-rich_cerulean font-black uppercase tracking-widest text-[10px] mb-2">
                          <Lightbulb size={14} /> Konteks SOLVIA
                        </span>
                        {item.solvia}
                      </p>
                    </div>
                  </div>

                  {/* Kolom Gambar Kanan (Media Wikipedia) */}
                  <div className="w-full md:w-56 shrink-0 flex flex-col items-center gap-3">
                    <div className="w-full h-40 bg-white border border-steel_blue-800/50 rounded-xl p-3 flex items-center justify-center shadow-inner relative overflow-hidden group">
                      {/* Ikon Placeholder saat memuat (atau jika error) */}
                      <ImageIcon
                        className="absolute text-steel_blue-800/20 z-0"
                        size={48}
                      />

                      {/* FIX: Komentar ESLint sekarang dibungkus dengan kurung kurawal */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={`Ilustrasi ${item.satuan}`}
                        className="max-w-full max-h-full object-contain relative z-10 mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-[10px] text-steel_blue-200 text-center italic font-medium leading-relaxed px-2">
                      {item.caption}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
