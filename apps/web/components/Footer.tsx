'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-[#3A3A3A] to-[#2a2a2a] text-white overflow-hidden">
      {/* Decorative Background Circles */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute w-[400px] h-[400px] -top-[200px] -right-[100px] rounded-full bg-gradient-to-r from-[#D4896C] to-transparent"></div>
        <div className="absolute w-[300px] h-[300px] -bottom-[150px] left-[10%] rounded-full bg-gradient-to-r from-[#D4896C] to-transparent"></div>
        <div className="absolute w-[250px] h-[250px] top-1/2 left-1/2 rounded-full bg-gradient-to-r from-[#9CAF88] to-transparent"></div>
      </div>

      {/* Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 pt-16 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="lg:col-span-1 md:col-span-2 max-w-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative w-12 h-12">
              <div className="absolute inset-[-4px] bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-full opacity-20 blur-md"></div>
              <Image
                src="/Gemini_Generated_Image_mzx9lqmzx9lqmzx9.png"
                alt="Cookie Knots Logo"
                width={48}
                height={48}
                className="relative z-10 rounded-full"
              />
            </div>
            <div>
              <div className="font-cormorant text-2xl font-bold">Cookie Knots</div>
              <div className="font-quicksand text-[0.65rem] text-[#D4896C] uppercase tracking-[0.15em] font-medium -mt-1">
                Handcrafted with Love
              </div>
            </div>
          </div>

          <p className="font-quicksand text-sm text-white/70 leading-relaxed mb-6">
            Creating unique, handcrafted crochet pieces that bring warmth and joy to your home. Every stitch is made with love and attention to detail.
          </p>

          <div className="flex gap-4">
            {['📷', '📘', '📌', '🐦'].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur flex items-center justify-center text-lg transition-all hover:bg-[#D4896C] hover:-translate-y-1 hover:shadow-lg"
                aria-label="Social"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="font-cormorant text-xl font-semibold mb-6">Shop</h3>
          <ul className="space-y-3">
            {['New Arrivals', 'Best Sellers', 'Sale Items', 'Collections', 'Custom Orders'].map((item, i) => (
              <li key={i}>
                <Link href="#" className="font-quicksand text-sm text-white/70 hover:text-[#D4896C] transition-all hover:pl-2 inline-block before:content-[''] before:inline-block before:w-0 before:h-0.5 before:bg-[#D4896C] before:transition-all hover:before:w-3 before:mr-0 hover:before:mr-2">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h3 className="font-cormorant text-xl font-semibold mb-6">Support</h3>
          <ul className="space-y-3">
            {['Contact Us', 'FAQ', 'Shipping Info', 'Returns', 'Care Guide'].map((item, i) => (
              <li key={i}>
                <Link href="#" className="font-quicksand text-sm text-white/70 hover:text-[#D4896C] transition-all hover:pl-2 inline-block before:content-[''] before:inline-block before:w-0 before:h-0.5 before:bg-[#D4896C] before:transition-all hover:before:w-3 before:mr-0 hover:before:mr-2">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-cormorant text-xl font-semibold mb-6">Newsletter</h3>
          <p className="font-quicksand text-sm text-white/70 mb-4 leading-relaxed">
            Subscribe to get special offers, free giveaways, and updates.
          </p>
          <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="px-5 py-3.5 rounded-full border border-white/20 bg-white/5 backdrop-blur text-white placeholder:text-white/40 font-quicksand text-sm outline-none focus:border-[#D4896C] focus:bg-white/10 transition-all"
              required
            />
            <button
              type="submit"
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#D4896C] to-[#C69C7B] text-white font-quicksand font-semibold text-sm transition-all hover:-translate-y-0.5 hover:shadow-lg shadow-[#D4896C]/20"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="font-quicksand text-sm text-white/60">
          © {currentYear}{' '}
          <Link href="/" className="text-[#D4896C] font-semibold hover:text-[#C69C7B] transition-colors">
            Cookie Knots
          </Link>
          . All rights reserved.
        </p>

        <ul className="flex gap-8">
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, i) => (
            <li key={i}>
              <Link href="#" className="font-quicksand text-sm text-white/60 hover:text-[#D4896C] transition-colors">
                {item}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex gap-3">
          {['💳', '💵', '🔒'].map((icon, i) => (
            <div key={i} className="w-10 h-7 bg-white/10 backdrop-blur rounded-md flex items-center justify-center text-xs">
              {icon}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}