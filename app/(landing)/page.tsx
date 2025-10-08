import Link from "next/link";
import { Apple, Play } from "lucide-react";
import Courses from "./courses";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function LandingPage() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-green-50">
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-28 text-center">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight text-gray-900">
            <span className="block">Understand.</span>
            <span className="block text-green-600">Apply. Learn.</span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-lg sm:text-xl">
            Understand, apply, and improve with short, engaging exercises that make learning part of your daily flow.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-white bg-green-500 rounded-full shadow-md hover:bg-green-600 hover:shadow-lg transition-all duration-300"
            >
              Get Started
            </Link>

            <Link
              href="#features"
              className="inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-green-600 border border-green-400 rounded-full hover:bg-green-50 transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Subtle decorative background */}
        <div className="absolute inset-0 -z-10 opacity-40">
          <div className="absolute w-[500px] h-[500px] bg-green-300 rounded-full blur-3xl top-[-100px] left-[-150px]" />
          <div className="absolute w-[400px] h-[400px] bg-emerald-200 rounded-full blur-3xl bottom-[-100px] right-[-150px]" />
        </div>
      </section>

      {/* Categories strip */}
      <Courses />

      {/* Alternating feature rows */}
      <section className="max-w-6xl mx-auto px-6 py-24 space-y-32">
  {/* Row 1 */}
  <div className="grid md:grid-cols-2 gap-12 items-center">
    <div className="flex justify-center md:justify-start">
      <div className="relative">
        <div className="w-64 h-64 bg-gradient-to-br from-green-200 to-blue-200 rounded-3xl transform rotate-6"></div>
        <div className="absolute inset-0 flex items-center justify-center text-9xl transform -rotate-6">
          🌿
        </div>
      </div>
    </div>
    <div>
      <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
        Learn. Reflect. Grow.
      </h3>
      <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
        Bloom turns learning into a habit. With small, focused lessons and quick applications, 
        you’ll strengthen your skills and see real growth—one concept at a time.
      </p>
    </div>
  </div>

  {/* Row 2 */}
  <div className="grid md:grid-cols-2 gap-12 items-center">
    <div className="order-2 md:order-1">
      <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
        Built on Bloom’s Taxonomy
      </h3>
      <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
        Inspired by Bloom’s Taxonomy, every lesson helps you climb from understanding to application and mastery.
        You’ll think deeper, connect ideas, and grow more confident with every challenge.
      </p>
    </div>
    <div className="order-1 md:order-2 flex justify-center md:justify-end">
      <div className="relative">
        <div className="w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-3xl transform -rotate-6"></div>
        <div className="absolute inset-0 flex items-center justify-center text-9xl transform rotate-6">
          🧠
        </div>
      </div>
    </div>
  </div>

  {/* Row 3 */}
  <div className="grid md:grid-cols-2 gap-12 items-center">
    <div className="flex justify-center md:justify-start">
      <div className="relative">
        <div className="w-64 h-64 bg-gradient-to-br from-orange-200 to-red-200 rounded-3xl transform rotate-6"></div>
        <div className="absolute inset-0 flex items-center justify-center text-9xl transform -rotate-6">
          🚀
        </div>
      </div>
    </div>
    <div>
      <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
        Stay motivated
      </h3>
      <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
        Growth takes consistency. Bloom keeps you inspired with progress tracking, challenges, 
        and small wins that make every learning step feel rewarding.
      </p>
    </div>
  </div>

  {/* Row 4 */}
  <div className="grid md:grid-cols-2 gap-12 items-center">
    <div className="order-2 md:order-1">
      <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4">
        Personalized for your pace
      </h3>
      <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
        Powered by AI, Bloom adapts each lesson to your strengths, pace, and goals—so you’re always 
        learning what matters most to you, right when you’re ready for it.
      </p>
    </div>
    <div className="order-1 md:order-2 flex justify-center md:justify-end">
      <div className="relative">
        <div className="w-64 h-64 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-3xl transform -rotate-6"></div>
        <div className="absolute inset-0 flex items-center justify-center text-9xl transform rotate-6">
          🎯
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Start your journey section */}
      <section className="relative w-full bg-[#0A0F2C] text-white py-24 flex flex-col items-center justify-center overflow-hidden">
  {/* Geometric background */}
  <div className="absolute inset-0 opacity-10 bg-[url('/patterns/geometric.svg')] bg-cover bg-center" />

  <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
    <h2 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
      Start learning <span className="text-[#21D07A]">now</span>
    </h2>

    <p className="text-lg md:text-xl text-white/80 mb-10">
      Join over 1 other users now.
    </p>

    <Button
      className="bg-[#21D07A] hover:bg-[#19b468] text-white text-lg px-10 py-6 rounded-full mb-8 shadow-xl transition-transform hover:scale-105"
    >
      Get started
    </Button>

    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href="#"
        className="flex items-center gap-3 bg-[#0E133F] hover:bg-[#141B52] border border-white/10 rounded-xl px-6 py-3 transition-all"
      >
        <Apple className="w-6 h-6" />
        <div className="text-left">
          <p className="text-xs text-white/60">Get it on</p>
          <p className="font-semibold">App Store</p>
        </div>
      </a>

      <a
        href="#"
        className="flex items-center gap-3 bg-[#0E133F] hover:bg-[#141B52] border border-white/10 rounded-xl px-6 py-3 transition-all"
      >
        <Play className="w-6 h-6" />
        <div className="text-left">
          <p className="text-xs text-white/60">Get it on</p>
          <p className="font-semibold">Google Play</p>
        </div>
      </a>
    </div>
  </div>
</section>

    </div>
  );
}
