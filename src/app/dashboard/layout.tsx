import Link from "next/link";
import { ArrowLeft, Activity, Wifi, BookOpen } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-light_blue_solvia-900 font-sans text-deep_space_blue">
      {/* GLOBAL DASHBOARD NAVBAR */}
      <nav className="bg-white border-b border-steel_blue-800 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-steel_blue-200 hover:text-rich_cerulean transition-colors flex items-center gap-2"
            >
              <ArrowLeft size={20} />
              <span className="text-sm font-bold hidden sm:inline">
                Kembali
              </span>
            </Link>
            <div className="h-6 w-[1px] bg-steel_blue-800"></div>
            <Link
              href="/dashboard"
              className="text-xl font-black text-deep_space_blue flex items-center gap-2 hover:text-rich_cerulean transition-colors"
            >
              <Activity className="text-rich_cerulean" /> Live Telemetry
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/panduan"
              className="flex items-center gap-2 text-xs font-bold text-steel_blue-300 hover:text-rich_cerulean transition-colors px-3 py-2 border border-steel_blue-800 rounded-lg hover:bg-light_blue_solvia-900"
            >
              <BookOpen size={16} />{" "}
              <span className="hidden sm:inline">Panduan</span>
            </Link>

            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-lg">
              <Wifi size={16} className="text-emerald-600 animate-pulse" />
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest hidden md:inline">
                Node-01 Connected
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Konten spesifik halaman akan dirender di sini */}
      {children}
    </div>
  );
}
