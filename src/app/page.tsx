"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="h-full overflow-y-auto bg-transparent">

      {/* FULL PAGE BACKGROUND (OVERRIDES LAYOUT LOOK) */}
      <div className="min-h-full bg-linear-to-br from-purple-600 via-pink-500 to-red-400 text-white flex flex-col">

        {/* NAVBAR */}
        <div className="flex justify-between items-center px-8 py-4 backdrop-blur-lg bg-white/10 sticky top-0 z-10">
          <h1 className="text-xl font-bold tracking-wide">
            🚨 Prohorini
          </h1>

          <div className="space-x-4">
            <Link href="/auth/login" className="hover:underline">
              Login
            </Link>
            <Link
              href="/auth/register"
              className="bg-white text-black px-4 py-1 rounded-lg shadow hover:scale-105 transition"
            >
              Register
            </Link>
          </div>
        </div>

        {/* HERO */}
        <div className="flex items-center justify-center px-6 py-10">
  <div className="text-center max-w-2xl">

    <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
      Stay Safe. Stay Connected.
    </h2>

    <p className="text-base opacity-90 mb-6">
      Real-time location sharing, SOS alerts, and community safety reporting — all in one platform.
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-3">
      <Link
        href="/dashboard"
        className="bg-white text-black px-6 py-2.5 rounded-lg font-medium shadow-md hover:scale-105 transition"
      >
        Enter App
      </Link>

      <Link
        href="/auth/register"
        className="border border-white px-6 py-2.5 rounded-lg hover:bg-white hover:text-black transition"
      >
        Get Started
      </Link>
    </div>

  </div>
</div>

        {/* FEATURES */}
       <div className="px-6 md:px-12 pb-16">
  <h3 className="text-2xl font-bold text-center mb-10">
    Powerful Safety Features
  </h3>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* CARD 1 */}
    <Link href="/auth/register">
      <div className="cursor-pointer bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition duration-300">
        <h3 className="text-xl font-semibold mb-2">📍 Live Tracking</h3>
        <p className="text-sm opacity-90">
          Share your real-time location with trusted contacts.
        </p>
      </div>
    </Link>

    {/* CARD 2 */}
    <Link href="/auth/register">
      <div className="cursor-pointer bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition duration-300">
        <h3 className="text-xl font-semibold mb-2">🚨 SOS Alert</h3>
        <p className="text-sm opacity-90">
          Instantly notify your safety circle during emergencies.
        </p>
      </div>
    </Link>

    {/* CARD 3 */}
    <Link href="/auth/register">
      <div className="cursor-pointer bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl transition duration-300">
        <h3 className="text-xl font-semibold mb-2">🗺 Crime Map</h3>
        <p className="text-sm opacity-90">
          View nearby crime zones and stay aware.
        </p>
      </div>
    </Link>

  </div>
</div>

      </div>
    </div>
  );
}