'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Quicksand:wght@400;500;600&display=swap');

        .hero-section {
          position: relative;
          min-height: 100vh;
          background: linear-gradient(135deg, var(--cream) 0%, var(--warm-white) 100%);
          padding: 8rem 2rem 4rem;
          overflow: hidden;
        }

        .hero-container {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .hero-content {
          animation: fadeInUp 1s ease-out;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(212, 137, 108, 0.1);
          border: 1px solid var(--terracotta);
          color: var(--terracotta);
          padding: 0.5rem 1.25rem;
          border-radius: 50px;
          font-family: 'Quicksand', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          margin-bottom: 2rem;
          animation: fadeInUp 1s ease-out 0.2s backwards;
        }

        .hero-badge::before {
          content: '✨';
          font-size: 1rem;
        }

        .hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 4.5rem;
          font-weight: 700;
          color: var(--charcoal);
          line-height: 1.1;
          margin-bottom: 1.5rem;
          letter-spacing: 0.01em;
          animation: fadeInUp 1s ease-out 0.3s backwards;
        }

        .hero-title .highlight {
          background: linear-gradient(135deg, var(--terracotta), var(--clay));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          position: relative;
          display: inline-block;
        }

        .hero-title .highlight::after {
          content: '';
          position: absolute;
          bottom: 10px;
          left: 0;
          right: 0;
          height: 12px;
          background: var(--sage);
          opacity: 0.3;
          z-index: -1;
          border-radius: 4px;
        }

        .hero-description {
          font-family: 'Quicksand', sans-serif;
          font-size: 1.15rem;
          color: var(--charcoal);
          opacity: 0.8;
          line-height: 1.8;
          margin-bottom: 2.5rem;
          max-width: 540px;
          animation: fadeInUp 1s ease-out 0.4s backwards;
        }

        .hero-cta-group {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          animation: fadeInUp 1s ease-out 0.5s backwards;
        }

        .hero-cta-primary {
          background: linear-gradient(135deg, var(--terracotta), var(--clay));
          color: white;
          border: none;
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 16px rgba(212, 137, 108, 0.3);
          letter-spacing: 0.02em;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .hero-cta-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(212, 137, 108, 0.4);
        }

        .hero-cta-secondary {
          background: transparent;
          color: var(--charcoal);
          border: 2px solid var(--charcoal);
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.02em;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .hero-cta-secondary:hover {
          background: var(--charcoal);
          color: white;
          transform: translateY(-3px);
        }

        .hero-stats {
          display: flex;
          gap: 3rem;
          margin-top: 3rem;
          padding-top: 3rem;
          border-top: 1px solid rgba(58, 58, 58, 0.1);
          animation: fadeInUp 1s ease-out 0.6s backwards;
        }

        .hero-stat {
          display: flex;
          flex-direction: column;
        }

        .hero-stat-number {
          font-family: 'Cormorant Garamond', serif;
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--terracotta);
          line-height: 1;
        }

        .hero-stat-label {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.9rem;
          color: var(--charcoal);
          opacity: 0.7;
          margin-top: 0.5rem;
          letter-spacing: 0.05em;
        }

        .hero-image-section {
          position: relative;
          animation: fadeInRight 1s ease-out 0.4s backwards;
        }

        .hero-image-wrapper {
          position: relative;
          width: 100%;
          height: 600px;
          border-radius: 30px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(58, 58, 58, 0.15);
        }

        .hero-image-wrapper::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--terracotta) 0%, transparent 50%);
          opacity: 0.15;
          z-index: 1;
        }

        .hero-floating-card {
          position: absolute;
          background: white;
          border-radius: 20px;
          padding: 1.5rem;
          box-shadow: 0 10px 40px rgba(58, 58, 58, 0.12);
          animation: floatCard 6s ease-in-out infinite;
        }

        .hero-floating-card:nth-child(1) {
          top: 10%;
          right: -10%;
          width: 200px;
          animation-delay: 0s;
        }

        .hero-floating-card:nth-child(2) {
          bottom: 15%;
          left: -10%;
          width: 180px;
          animation-delay: 2s;
        }

        .floating-card-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .floating-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--charcoal);
          margin-bottom: 0.25rem;
        }

        .floating-card-text {
          font-family: 'Quicksand', sans-serif;
          font-size: 0.85rem;
          color: var(--charcoal);
          opacity: 0.7;
        }

        .hero-decorative-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
          pointer-events: none;
          z-index: 1;
          animation: blobFloat 20s ease-in-out infinite;
        }

        .hero-decorative-blob:nth-child(1) {
          width: 400px;
          height: 400px;
          background: var(--sage);
          top: -100px;
          right: 10%;
          animation-delay: 0s;
        }

        .hero-decorative-blob:nth-child(2) {
          width: 350px;
          height: 350px;
          background: var(--terracotta);
          bottom: -100px;
          left: 5%;
          animation-delay: 5s;
        }

        .hero-decorative-blob:nth-child(3) {
          width: 300px;
          height: 300px;
          background: var(--clay);
          top: 50%;
          left: 50%;
          animation-delay: 10s;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes floatCard {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(2deg);
          }
        }

        @keyframes blobFloat {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -30px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @media (max-width: 968px) {
          .hero-section {
            padding: 6rem 1.5rem 3rem;
          }

          .hero-container {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .hero-title {
            font-size: 3rem;
          }

          .hero-description {
            font-size: 1rem;
          }

          .hero-image-section {
            order: -1;
          }

          .hero-image-wrapper {
            height: 400px;
          }

          .hero-stats {
            gap: 2rem;
          }

          .hero-stat-number {
            font-size: 2rem;
          }

          .hero-floating-card {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2.5rem;
          }

          .hero-cta-group {
            flex-direction: column;
          }

          .hero-cta-primary,
          .hero-cta-secondary {
            width: 100%;
            justify-content: center;
          }

          .hero-stats {
            flex-wrap: wrap;
            gap: 1.5rem;
          }
        }
      `}</style>

      <section className="hero-section">
        <div className="hero-decorative-blob"></div>
        <div className="hero-decorative-blob"></div>
        <div className="hero-decorative-blob"></div>

        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              New Collection Available
            </div>

            <h1 className="hero-title">
              Handcrafted <span className="highlight">Crochet</span> Magic in Every Stitch
            </h1>

            <p className="hero-description">
              Discover our unique collection of handmade crochet products, lovingly crafted with premium yarn and meticulous attention to detail. Each piece tells a story of passion, creativity, and timeless artistry.
            </p>

            <div className="hero-cta-group">
              <Link href="/shop" className="hero-cta-primary">
                Explore Collection
                <span>→</span>
              </Link>
              <Link href="/custom" className="hero-cta-secondary">
                Custom Orders
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-number">500+</div>
                <div className="hero-stat-label">HAPPY CUSTOMERS</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">1000+</div>
                <div className="hero-stat-label">ITEMS CRAFTED</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-number">100%</div>
                <div className="hero-stat-label">HANDMADE</div>
              </div>
            </div>
          </div>

          <div className="hero-image-section">
            <div className="hero-image-wrapper">
              {/* Replace with your actual product image */}
              <Image
                src="/Gemini_Generated_Image_o9og67o9og67o9og.png"
                alt="Beautiful handcrafted crochet products"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>

            <div className="hero-floating-card">
              <div className="floating-card-icon">🧶</div>
              <div className="floating-card-title">Premium Yarn</div>
              <div className="floating-card-text">Highest quality materials</div>
            </div>

            <div className="hero-floating-card">
              <div className="floating-card-icon">💝</div>
              <div className="floating-card-title">Made with Love</div>
              <div className="floating-card-text">Each piece is unique</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}