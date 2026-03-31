"use client";

export default function Footer() {
  return (
    <footer className="mt-10 bg-white/70 backdrop-blur-lg border-t border-white/40 shadow-inner">
      <div className="max-w-7xl mx-auto px-3 py-3 flex flex-col md:flex-row justify-between items-center gap-2">

        
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            🛡️ Prohorini
          </h2>
          <p className="text-sm text-gray-500">
            Stay aware. Stay safe.
          </p>
        </div>

       
        <div className="text-xs text-gray-400">
          © {new Date().getFullYear()} Safety App. All rights reserved.
        </div>
      </div>
    </footer>
  );
}