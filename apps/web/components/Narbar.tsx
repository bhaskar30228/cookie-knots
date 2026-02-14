'use client';

import { useState ,useEffect} from "react"
import Image from 'next/image';
import Link from 'next/link';
import { useAuth, useLogout } from '@/features/auth/hooks';

export default function Navbar() {
  const { data, isLoading } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { mutate: logout } = useLogout();
  const user = data?.user?.user ?? data?.user;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', href: '/products' },
    { name: 'Collections', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <>
      <nav className={`sticky top-0 left-0 right-0 z-[1000] transition-all duration-400 ${scrolled ? 'bg-[#FFF8F0]/95 backdrop-blur-xl shadow-lg' : ''}`}>
        {/* Decorative Elements */}
        <div className="absolute w-30 h-30 rounded-full bg-gradient-to-r from-[#9CAF88] to-transparent opacity-[0.06] -top-10 right-[10%] pointer-events-none animate-[float_20s_ease-in-out_infinite]"></div>
        <div className="absolute w-30 h-30 rounded-full bg-gradient-to-r from-[#D4896C] to-transparent opacity-[0.06] -bottom-15 left-[15%] pointer-events-none animate-[float_20s_ease-in-out_infinite] [animation-delay:5s]"></div>

        <div className={`max-w-7xl mx-auto px-8 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'} flex items-center justify-between`}>
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-4 relative z-10 group">
            <div className="relative w-12 h-12 transition-transform duration-400 group-hover:rotate-6 group-hover:scale-105">
              <div className="absolute inset-[-4px] bg-gradient-to-br from-[#D4896C] to-[#C69C7B] rounded-full opacity-15 blur-md transition-opacity group-hover:opacity-25"></div>
              <Image
                src="/Gemini_Generated_Image_mzx9lqmzx9lqmzx9.png"
                alt="Cookie Knots Logo"
                width={48}
                height={48}
                className="relative z-10 rounded-full"
              />
            </div>
            <div>
              <div className="font-cormorant text-2xl font-bold text-[#3A3A3A] tracking-tight">
                Cookie Knots
              </div>
              <div className="font-quicksand text-[0.65rem] text-[#D4896C] uppercase tracking-[0.15em] font-medium -mt-1">
                Handcrafted with Love
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link
                  href={link.href}
                  className="relative font-quicksand text-sm font-medium text-[#3A3A3A] py-2 transition-colors hover:text-[#D4896C] after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-[#D4896C] after:to-[#9CAF88] after:-translate-x-1/2 after:transition-all after:duration-400 hover:after:w-full"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <button className="relative p-2 text-[#3A3A3A] text-xl transition-all hover:text-[#D4896C] hover:-translate-y-0.5" aria-label="Search">
              🔍
            </button>

            {!isLoading && user ? (
              <>
                <Link href="/profile" className="relative p-2 text-[#3A3A3A] text-xl transition-all hover:text-[#D4896C] hover:-translate-y-0.5" aria-label="Profile">
                  👤
                </Link>
                <button
                  onClick={() => logout()}
                  className="bg-gradient-to-r from-[#D4896C] to-[#C69C7B] text-white px-7 py-3 rounded-full font-quicksand font-semibold text-sm transition-all hover:-translate-y-0.5 hover:shadow-lg shadow-[#D4896C]/25"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="bg-gradient-to-r from-[#D4896C] to-[#C69C7B] text-white px-7 py-3 rounded-full font-quicksand font-semibold text-sm transition-all hover:-translate-y-0.5 hover:shadow-lg shadow-[#D4896C]/25">
                  Login
                </Link>
              </>
            )}

            <button className="relative p-2 text-[#3A3A3A] text-xl transition-all hover:text-[#D4896C] hover:-translate-y-0.5" aria-label="Shopping Cart">
              🛒
              <span className="absolute top-0 right-0 bg-[#D4896C] text-white text-[0.65rem] font-semibold px-1.5 py-0.5 rounded-full font-quicksand">3</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden flex flex-col gap-1.5 p-2 z-[1001] ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-[#3A3A3A] rounded transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-[#3A3A3A] rounded transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-[#3A3A3A] rounded transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed top-0 ${mobileMenuOpen ? 'right-0' : '-right-full'} w-full max-w-sm h-screen bg-[#FFFBF7] pt-24 px-8 pb-8 transition-all duration-400 shadow-2xl overflow-y-auto z-[1000]`}>
        <ul className="flex flex-col gap-0 mb-8">
          {navLinks.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-cormorant text-3xl font-semibold text-[#3A3A3A] py-4 border-b border-[#3A3A3A]/8 block transition-all hover:text-[#D4896C] hover:pl-4"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4 mt-8">
          <button className="w-full bg-gradient-to-r from-[#D4896C] to-[#C69C7B] text-white px-7 py-4 rounded-full font-quicksand font-semibold text-sm">
            Start Creating
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-[#3A3A3A]/40 backdrop-blur z-[999]"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}