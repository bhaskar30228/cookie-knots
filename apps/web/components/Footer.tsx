'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');

        .footer-section {
          position: relative;
          background: linear-gradient(135deg, var(--charcoal) 0%, #2a2a2a 100%);
          color: white;
          overflow: hidden;
        }

        .footer-decorative {
          position: absolute;
          inset: 0;
          opacity: 0.05;
          pointer-events: none;
        }

        .footer-decorative-circle {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, var(--terracotta), transparent);
        }

        .footer-decorative-circle:nth-child(1) {
          width: 400px;
          height: 400px;
          top: -200px;
          right: -100px;
        }

        .footer-decorative-circle:nth-child(2) {
          width: 300px;
          height: 300px;
          bottom: -150px;
          left: 10%;
        }

        .footer-decorative-circle:nth-child(3) {
          width: 250px;
          height: 250px;
          top: 50%;
          left: 50%;
          background: radial-gradient(circle, var(--sage), transparent);
        }

        .footer-top {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 4rem 2rem 3rem;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
        }

        .footer-brand {
          max-width: 350px;
        }

        .footer-logo-section {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .footer-logo-wrapper {
          position: relative;
          width: 50px;
          height: 50px;
        }

        .footer-logo-bg {
          position: absolute;
          inset: -4px;
          background: linear-gradient(135deg, var(--terracotta), var(--clay));
          border-radius: 50%;
          opacity: 0.2;
          filter: blur(8px);
        }

        .footer-brand-name {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: white;
          letter-spacing: 0.02em;
        }

        .footer-brand-tagline {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.7rem;
          color: var(--terracotta);
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-top: -4px;
          font-weight: 500;
        }

        .footer-description {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.95rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 1.5rem;
        }

        .footer-social {
          display: flex;
          gap: 1rem;
        }

        .footer-social-link {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          transition: all 0.3s ease;
          text-decoration: none;
          backdrop-filter: blur(10px);
        }

        .footer-social-link:hover {
          background: var(--terracotta);
          transform: translateY(-3px);
          box-shadow: 0 4px 12px rgba(212, 137, 108, 0.3);
        }

        .footer-column {
          display: flex;
          flex-direction: column;
        }

        .footer-column-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem;
          font-weight: 600;
          color: white;
          margin-bottom: 1.5rem;
          letter-spacing: 0.02em;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          list-style: none;
        }

        .footer-link {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          width: fit-content;
        }

        .footer-link::before {
          content: '';
          width: 0;
          height: 2px;
          background: var(--terracotta);
          transition: width 0.3s ease;
        }

        .footer-link:hover {
          color: var(--terracotta);
          padding-left: 0.5rem;
        }

        .footer-link:hover::before {
          width: 12px;
        }

        .footer-newsletter {
          display: flex;
          flex-direction: column;
        }

        .footer-newsletter-text {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 1rem;
          line-height: 1.6;
        }

        .footer-newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-newsletter-input {
          padding: 0.875rem 1.25rem;
          border-radius: 50px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-family: 'Quicksand', sans-serif;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .footer-newsletter-input::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }

        .footer-newsletter-input:focus {
          outline: none;
          border-color: var(--terracotta);
          background: rgba(255, 255, 255, 0.1);
        }

        .footer-newsletter-button {
          padding: 0.875rem 1.5rem;
          border-radius: 50px;
          border: none;
          background: linear-gradient(135deg, var(--terracotta), var(--clay));
          color: white;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(212, 137, 108, 0.2);
        }

        .footer-newsletter-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(212, 137, 108, 0.3);
        }

        .footer-bottom {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .footer-copyright {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .footer-copyright-link {
          color: var(--terracotta);
          text-decoration: none;
          font-weight: 600;
          transition: color 0.3s ease;
        }

        .footer-copyright-link:hover {
          color: var(--clay);
        }

        .footer-bottom-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }

        .footer-bottom-link {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-bottom-link:hover {
          color: var(--terracotta);
        }

        .footer-payment-icons {
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .footer-payment-icon {
          width: 40px;
          height: 28px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          backdrop-filter: blur(10px);
        }

        @media (max-width: 968px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
            padding: 3rem 1.5rem 2rem;
          }

          .footer-brand {
            grid-column: 1 / -1;
            max-width: 100%;
          }
        }

        @media (max-width: 640px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            padding: 1.5rem 1.5rem;
          }

          .footer-bottom-links {
            flex-direction: column;
            gap: 1rem;
          }
        }
      `}</style>

      <footer className="footer-section">
        <div className="footer-decorative">
          <div className="footer-decorative-circle"></div>
          <div className="footer-decorative-circle"></div>
          <div className="footer-decorative-circle"></div>
        </div>

        <div className="footer-top">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo-section">
              <div className="footer-logo-wrapper">
                <div className="footer-logo-bg"></div>
                <Image
                  src="/Gemini_Generated_Image_mzx9lqmzx9lqmzx9.png"
                  alt="Cookie Knots Logo"
                  width={50}
                  height={50}
                  style={{ position: 'relative', zIndex: 1, borderRadius: '50%' }}
                />
              </div>
              <div>
                <div className="footer-brand-name">Cookie Knots</div>
                <div className="footer-brand-tagline">Handcrafted with Love</div>
              </div>
            </div>

            <p className="footer-description">
              Creating unique, handcrafted crochet pieces that bring warmth and joy to your home. Every stitch is made with love and attention to detail.
            </p>

            <div className="footer-social">
              <a href="https://instagram.com" className="footer-social-link" aria-label="Instagram">
                📷
              </a>
              <a href="https://facebook.com" className="footer-social-link" aria-label="Facebook">
                📘
              </a>
              <a href="https://pinterest.com" className="footer-social-link" aria-label="Pinterest">
                📌
              </a>
              <a href="https://twitter.com" className="footer-social-link" aria-label="Twitter">
                🐦
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="footer-column">
            <h3 className="footer-column-title">Shop</h3>
            <ul className="footer-links">
              <li><Link href="/shop/new" className="footer-link">New Arrivals</Link></li>
              <li><Link href="/shop/bestsellers" className="footer-link">Best Sellers</Link></li>
              <li><Link href="/shop/sale" className="footer-link">Sale Items</Link></li>
              <li><Link href="/collections" className="footer-link">Collections</Link></li>
              <li><Link href="/custom" className="footer-link">Custom Orders</Link></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="footer-column">
            <h3 className="footer-column-title">Support</h3>
            <ul className="footer-links">
              <li><Link href="/contact" className="footer-link">Contact Us</Link></li>
              <li><Link href="/faq" className="footer-link">FAQ</Link></li>
              <li><Link href="/shipping" className="footer-link">Shipping Info</Link></li>
              <li><Link href="/returns" className="footer-link">Returns</Link></li>
              <li><Link href="/care" className="footer-link">Care Guide</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h3 className="footer-column-title">Newsletter</h3>
            <p className="footer-newsletter-text">
              Subscribe to get special offers, free giveaways, and updates.
            </p>
            <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="footer-newsletter-input"
                required
              />
              <button type="submit" className="footer-newsletter-button">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} <Link href="/" className="footer-copyright-link">Cookie Knots</Link>. All rights reserved.
          </p>

          <ul className="footer-bottom-links">
            <li><Link href="/privacy" className="footer-bottom-link">Privacy Policy</Link></li>
            <li><Link href="/terms" className="footer-bottom-link">Terms of Service</Link></li>
            <li><Link href="/cookies" className="footer-bottom-link">Cookie Policy</Link></li>
          </ul>

          <div className="footer-payment-icons">
            <div className="footer-payment-icon">💳</div>
            <div className="footer-payment-icon">💵</div>
            <div className="footer-payment-icon">🔒</div>
          </div>
        </div>
      </footer>
    </>
  );
}