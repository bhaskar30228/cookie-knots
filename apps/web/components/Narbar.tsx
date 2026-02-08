'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth, useLogout } from '@/features/auth/hooks';

export default function Navbar() {
  const { data, isLoading } = useAuth()
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {mutate:logout}=useLogout();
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
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');
        
        :root {
          --cream: #FFF8F0;
          --terracotta: #D4896C;
          --sage: #9CAF88;
          --clay: #C69C7B;
          --charcoal: #3A3A3A;
          --warm-white: #FFFBF7;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: var(--cream);
          font-family: 'Quicksand', sans-serif;
        }

        .navbar-container {
          position: sticky;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .navbar-container.scrolled {
          background: rgba(255, 248, 240, 0.95);
          backdrop-filter: blur(12px);
          box-shadow: 0 4px 24px rgba(58, 58, 58, 0.08);
        }

        .navbar {
          max-width: 1400px;
          margin: 0 auto;
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: padding 0.3s ease;
        }

        .navbar-container.scrolled .navbar {
          padding: 1rem 2rem;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 1rem;
          text-decoration: none;
          position: relative;
          z-index: 10;
        }

        .logo-wrapper {
          position: relative;
          width: 50px;
          height: 50px;
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .logo-section:hover .logo-wrapper {
          transform: rotate(5deg) scale(1.05);
        }

        .logo-background {
          position: absolute;
          inset: -4px;
          background: linear-gradient(135deg, var(--terracotta), var(--clay));
          border-radius: 50%;
          opacity: 0.15;
          filter: blur(8px);
          transition: opacity 0.3s ease;
        }

        .logo-section:hover .logo-background {
          opacity: 0.25;
        }

        .brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--charcoal);
          letter-spacing: 0.02em;
          position: relative;
        }

        .brand-tagline {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.7rem;
          color: var(--terracotta);
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-top: -4px;
          font-weight: 500;
        }

        .nav-links {
          display: flex;
          gap: 2.5rem;
          align-items: center;
          list-style: none;
        }

        .nav-link {
          position: relative;
          font-family: 'Quicksand', sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--charcoal);
          text-decoration: none;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
          letter-spacing: 0.02em;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--terracotta), var(--sage));
          transform: translateX(-50%);
          transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav-link:hover {
          color: var(--terracotta);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .icon-button {
          position: relative;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          color: var(--charcoal);
          transition: all 0.3s ease;
          font-size: 1.3rem;
        }

        .icon-button:hover {
          color: var(--terracotta);
          transform: translateY(-2px);
        }

        .cart-badge {
          position: absolute;
          top: 0;
          right: 0;
          background: var(--terracotta);
          color: white;
          font-size: 0.65rem;
          font-weight: 600;
          padding: 0.15rem 0.4rem;
          border-radius: 10px;
          font-family: 'Quicksand', sans-serif;
        }

        .cta-button {
          background: linear-gradient(135deg, var(--terracotta), var(--clay));
          color: white;
          border: none;
          padding: 0.75rem 1.75rem;
          border-radius: 50px;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 12px rgba(212, 137, 108, 0.25);
          letter-spacing: 0.02em;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(212, 137, 108, 0.35);
        }

        .menu-toggle {
          display: none;
          flex-direction: column;
          gap: 6px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          z-index: 1001;
        }

        .menu-toggle span {
          width: 26px;
          height: 2px;
          background: var(--charcoal);
          transition: all 0.3s ease;
          border-radius: 2px;
        }

        .menu-toggle.open span:nth-child(1) {
          transform: rotate(45deg) translate(8px, 8px);
        }

        .menu-toggle.open span:nth-child(2) {
          opacity: 0;
        }

        .menu-toggle.open span:nth-child(3) {
          transform: rotate(-45deg) translate(7px, -7px);
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 100%;
          max-width: 400px;
          height: 100vh;
          background: var(--warm-white);
          padding: 6rem 2rem 2rem;
          transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: -4px 0 24px rgba(58, 58, 58, 0.1);
          overflow-y: auto;
        }

        .mobile-menu.open {
          right: 0;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 0;
          list-style: none;
          margin-bottom: 2rem;
        }

        .mobile-nav-link {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.75rem;
          font-weight: 600;
          color: var(--charcoal);
          text-decoration: none;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(58, 58, 58, 0.08);
          transition: all 0.3s ease;
          letter-spacing: 0.01em;
        }

        .mobile-nav-link:hover {
          color: var(--terracotta);
          padding-left: 1rem;
        }

        .mobile-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }

        .decorative-element {
          position: absolute;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: radial-gradient(circle, var(--sage), transparent);
          opacity: 0.06;
          pointer-events: none;
          animation: float 20s ease-in-out infinite;
        }

        .decorative-element:nth-child(1) {
          top: -40px;
          right: 10%;
          animation-delay: 0s;
        }

        .decorative-element:nth-child(2) {
          bottom: -60px;
          left: 15%;
          animation-delay: 5s;
          background: radial-gradient(circle, var(--terracotta), transparent);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.1); }
        }

        @media (max-width: 968px) {
          .nav-links {
            display: none;
          }

          .nav-actions .cta-button {
            display: none;
          }

          .menu-toggle {
            display: flex;
          }

          .navbar {
            padding: 1.25rem 1.5rem;
          }

          .brand-name {
            font-size: 1.5rem;
          }

          .logo-wrapper {
            width: 45px;
            height: 45px;
          }
        }

        @media (max-width: 480px) {
          .navbar {
            padding: 1rem 1rem;
          }

          .brand-name {
            font-size: 1.35rem;
          }

          .brand-tagline {
            font-size: 0.6rem;
          }

          .logo-wrapper {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>

      <nav className={`navbar-container ${scrolled ? 'scrolled' : ''}`}>
        <div className="decorative-element"></div>
        <div className="decorative-element"></div>

        <div className="navbar">
          <Link href="/" className="logo-section">
            <div className="logo-wrapper">
              <div className="logo-background"></div>
              <Image
                src="/Gemini_Generated_Image_mzx9lqmzx9lqmzx9.png"
                alt="Cookie Knots Logo"
                width={50}
                height={50}
                style={{ position: 'relative', zIndex: 1, borderRadius: '50%' }}
              />
            </div>
            <div>
              <div className="brand-name">Cookie Knots</div>
              <div className="brand-tagline">Handcrafted with Love</div>
            </div>
          </Link>

          <ul className="nav-links">
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link href={link.href} className="nav-link">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button className="icon-button" aria-label="Search">
              🔍
            </button>

            {!isLoading && user  ? (
              <>
                <Link href="/profile" className="icon-button" aria-label="Profile">
                  👤
                </Link>

                <button
                  className="cta-button"
                  onClick={() => logout()}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="cta-button">
                  Login
                </Link>

                <Link href="/register" className="cta-button">
                  Sign Up
                </Link>
              </>
            )}

            <button className="icon-button" aria-label="Shopping Cart">
              🛒
              <span className="cart-badge">3</span>
            </button>
          </div>

          <button
            className={`menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-actions">
          <button className="cta-button" style={{ width: '100%' }}>
            Start Creating
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(58, 58, 58, 0.4)',
            backdropFilter: 'blur(4px)',
            zIndex: 999
          }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}