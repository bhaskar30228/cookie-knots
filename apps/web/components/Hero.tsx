'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#FFF8F0] to-[#FFFBF7] pt-32 pb-16 px-8 overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute w-[400px] h-[400px] -top-[100px] right-[10%] rounded-full bg-[#9CAF88] blur-[80px] opacity-40 pointer-events-none z-10 animate-[blobFloat_20s_ease-in-out_infinite]"></div>
      <div className="absolute w-[350px] h-[350px] -bottom-[100px] left-[5%] rounded-full bg-[#D4896C] blur-[80px] opacity-40 pointer-events-none z-10 animate-[blobFloat_20s_ease-in-out_infinite] [animation-delay:5s]"></div>
      <div className="absolute w-[300px] h-[300px] top-1/2 left-1/2 rounded-full bg-[#C69C7B] blur-[80px] opacity-40 pointer-events-none z-10 animate-[blobFloat_20s_ease-in-out_infinite] [animation-delay:10s]"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-20">
        {/* Content */}
        <div className="animate-[fadeInUp_1s_ease-out]">
          <div className="inline-flex items-center gap-2 bg-[#D4896C]/10 border border-[#D4896C] text-[#D4896C] px-5 py-2 rounded-full font-quicksand text-sm font-semibold tracking-wide mb-8 animate-[fadeInUp_1s_ease-out_0.2s_backwards] before:content-['✨'] before:text-base">
            New Collection Available
          </div>

          <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl font-bold text-[#3A3A3A] leading-tight mb-6 animate-[fadeInUp_1s_ease-out_0.3s_backwards]">
            Handcrafted{' '}
            <span className="relative inline-block bg-gradient-to-r from-[#D4896C] to-[#C69C7B] bg-clip-text text-transparent after:content-[''] after:absolute after:bottom-2 after:left-0 after:right-0 after:h-3 after:bg-[#9CAF88] after:opacity-30 after:-z-10 after:rounded">
              Crochet
            </span>{' '}
            Magic in Every Stitch
          </h1>

          <p className="font-quicksand text-lg text-[#3A3A3A]/80 leading-relaxed mb-10 max-w-xl animate-[fadeInUp_1s_ease-out_0.4s_backwards]">
            Discover our unique collection of handmade crochet products, lovingly crafted with premium yarn and meticulous attention to detail. Each piece tells a story of passion, creativity, and timeless artistry.
          </p>

          <div className="flex flex-wrap gap-4 mb-12 animate-[fadeInUp_1s_ease-out_0.5s_backwards]">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4896C] to-[#C69C7B] text-white px-10 py-4 rounded-full font-quicksand font-semibold text-base transition-all hover:-translate-y-1 hover:shadow-xl shadow-[#D4896C]/30"
            >
              Explore Collection
              <span>→</span>
            </Link>
            <Link
              href="/custom"
              className="inline-flex items-center gap-2 bg-transparent border-2 border-[#3A3A3A] text-[#3A3A3A] px-10 py-4 rounded-full font-quicksand font-semibold text-base transition-all hover:bg-[#3A3A3A] hover:text-white hover:-translate-y-1"
            >
              Custom Orders
            </Link>
          </div>

          <div className="flex gap-12 pt-12 border-t border-[#3A3A3A]/10 animate-[fadeInUp_1s_ease-out_0.6s_backwards]">
            {[
              { number: '500+', label: 'HAPPY CUSTOMERS' },
              { number: '1000+', label: 'ITEMS CRAFTED' },
              { number: '100%', label: 'HANDMADE' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-cormorant text-4xl font-bold text-[#D4896C] leading-none">
                  {stat.number}
                </div>
                <div className="font-quicksand text-sm text-[#3A3A3A]/70 mt-2 tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="relative animate-[fadeInRight_1s_ease-out_0.4s_backwards] lg:order-last order-first">
          <div className="relative w-full h-[600px] rounded-[30px] overflow-hidden shadow-2xl before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-br before:from-[#D4896C]/15 before:to-transparent before:z-10">
            <Image
              src="/Gemini_Generated_Image_o9og67o9og67o9og.png"
              alt="Beautiful handcrafted crochet products"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Floating Cards */}
          <div className="hidden lg:block absolute top-[10%] -right-[10%] w-[200px] bg-white rounded-2xl p-6 shadow-xl animate-[floatCard_6s_ease-in-out_infinite]">
            <div className="text-3xl mb-2">🧶</div>
            <div className="font-cormorant text-lg font-semibold text-[#3A3A3A] mb-1">
              Premium Yarn
            </div>
            <div className="font-quicksand text-sm text-[#3A3A3A]/70">
              Highest quality materials
            </div>
          </div>

          <div className="hidden lg:block absolute bottom-[15%] -left-[10%] w-[180px] bg-white rounded-2xl p-6 shadow-xl animate-[floatCard_6s_ease-in-out_infinite] [animation-delay:2s]">
            <div className="text-3xl mb-2">💝</div>
            <div className="font-cormorant text-lg font-semibold text-[#3A3A3A] mb-1">
              Made with Love
            </div>
            <div className="font-quicksand text-sm text-[#3A3A3A]/70">
              Each piece is unique
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}