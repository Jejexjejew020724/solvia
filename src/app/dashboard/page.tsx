"use client";
import {
  ThermometerSun,
  Droplets,
  BatteryCharging,
  Power,
  AlertCircle,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

// Mock Data: Simulasi pergerakan suhu dan voltase
const dailyData = [
  { time: "06:00", temp: 26, voltage: 12.4 },
  { time: "08:00", temp: 35, voltage: 12.8 },
  { time: "10:00", temp: 65, voltage: 13.2 },
  { time: "12:00", temp: 88, voltage: 13.8 }, // Peak heat
  { time: "14:00", temp: 82, voltage: 13.5 },
  { time: "16:00", temp: 55, voltage: 12.9 },
  { time: "18:00", temp: 30, voltage: 12.5 },
];

export default function DashboardPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
      {/* 2. KPI CARDS (Metrik Utama) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-steel_blue-800 flex items-center gap-4 hover:-translate-y-1 transition-transform">
          <div className="w-14 h-14 shrink-0 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 border border-amber-100">
            <ThermometerSun size={28} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-steel_blue-300 uppercase tracking-widest mb-1">
              Titik Fokus Termal
            </p>
            <h3 className="text-3xl font-black text-deep_space_blue">
              88.4<span className="text-lg text-steel_blue-300">°C</span>
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-steel_blue-800 flex items-center gap-4 hover:-translate-y-1 transition-transform">
          <div className="w-14 h-14 shrink-0 rounded-full bg-rich_cerulean/10 flex items-center justify-center text-rich_cerulean border border-rich_cerulean/20">
            <BatteryCharging size={28} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-steel_blue-300 uppercase tracking-widest mb-1">
              Tegangan Aki (VRLA)
            </p>
            <h3 className="text-3xl font-black text-deep_space_blue">
              13.8<span className="text-lg text-steel_blue-300"> V</span>
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-steel_blue-800 flex items-center gap-4 hover:-translate-y-1 transition-transform">
          <div className="w-14 h-14 shrink-0 rounded-full bg-sky_blue_light/20 flex items-center justify-center text-rich_cerulean border border-sky_blue_light/40">
            <Droplets size={28} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-steel_blue-300 uppercase tracking-widest mb-1">
              Akumulasi Distilasi
            </p>
            <h3 className="text-3xl font-black text-deep_space_blue">
              1.25<span className="text-lg text-steel_blue-300"> L</span>
            </h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-steel_blue-800 flex items-center gap-4 hover:-translate-y-1 transition-transform">
          <div className="w-14 h-14 shrink-0 rounded-full bg-steel_blue-800 flex items-center justify-center text-steel_blue-300 border border-steel_blue-700">
            <Power size={28} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-steel_blue-300 uppercase tracking-widest mb-1">
              Status Pompa DC
            </p>
            <h3 className="text-xl font-black text-deep_space_blue mt-1">
              STANDBY
            </h3>
          </div>
        </div>
      </div>

      {/* 3. CHARTS & LOGS AREA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart: Pergerakan Suhu */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-steel_blue-800">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-black text-deep_space_blue">
                Kurva Suhu Evaporasi
              </h2>
              <p className="text-xs font-medium text-steel_blue-200">
                Data termal harian dari sensor DS18B20
              </p>
            </div>
            <span className="px-3 py-1 bg-light_blue_solvia-900 text-rich_cerulean text-xs font-bold rounded-md border border-steel_blue-700">
              Hari Ini
            </span>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={dailyData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eef7fa"
                />
                <XAxis
                  dataKey="time"
                  stroke="#a9d6e5"
                  tick={{ fill: "#61a5c2", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#a9d6e5"
                  tick={{ fill: "#61a5c2", fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  }}
                  itemStyle={{ fontWeight: "bold" }}
                />
                <Area
                  type="monotone"
                  dataKey="temp"
                  name="Suhu (°C)"
                  stroke="#f97316"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorTemp)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Event Logs */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-steel_blue-800 flex flex-col">
          <div className="mb-6">
            <h2 className="text-lg font-black text-deep_space_blue flex items-center gap-2">
              <AlertCircle size={18} className="text-steel_blue-300" /> Log
              Sistem
            </h2>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            <div className="flex gap-4 items-start relative pb-4">
              <div className="absolute left-1.5 top-6 bottom-[-16px] w-[2px] bg-steel_blue-800"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500 mt-1 relative z-10 shadow-[0_0_0_4px_white]"></div>
              <div>
                <p className="text-xs font-bold text-steel_blue-300">
                  12:05 WITA
                </p>
                <p className="text-sm font-bold text-deep_space_blue">
                  Suhu Optimal Tercapai
                </p>
                <p className="text-xs text-steel_blue-200 mt-0.5">
                  Melewati batas 85°C. Evaporasi maksimal.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start relative pb-4">
              <div className="absolute left-1.5 top-6 bottom-[-16px] w-[2px] bg-steel_blue-800"></div>
              <div className="w-3 h-3 rounded-full bg-rich_cerulean mt-1 relative z-10 shadow-[0_0_0_4px_white]"></div>
              <div>
                <p className="text-xs font-bold text-steel_blue-300">
                  08:30 WITA
                </p>
                <p className="text-sm font-bold text-deep_space_blue">
                  Solar Charge Aktif
                </p>
                <p className="text-xs text-steel_blue-200 mt-0.5">
                  Tegangan naik ke 12.8V.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start relative pb-4">
              <div className="w-3 h-3 rounded-full bg-steel_blue-300 mt-1 relative z-10 shadow-[0_0_0_4px_white]"></div>
              <div>
                <p className="text-xs font-bold text-steel_blue-300">
                  06:00 WITA
                </p>
                <p className="text-sm font-bold text-deep_space_blue">
                  Sistem Restart
                </p>
                <p className="text-xs text-steel_blue-200 mt-0.5">
                  Koneksi IoT diinisialisasi ulang.
                </p>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 py-3 rounded-xl border border-steel_blue-800 text-steel_blue-200 text-xs font-bold hover:bg-light_blue_solvia-900 transition-colors uppercase tracking-widest">
            Unduh Log (CSV)
          </button>
        </div>
      </div>
    </main>
  );
}
