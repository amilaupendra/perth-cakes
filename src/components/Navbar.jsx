"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif font-bold text-primary-dark">
          Sugar & Bloom
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center font-medium">
          <Link href="#about" className="hover:text-primary transition-colors">About</Link>
          <Link href="#menu" className="hover:text-primary transition-colors">Menu</Link>
          <Link href="#gallery" className="hover:text-primary transition-colors">Gallery</Link>
          <Link href="#faq" className="hover:text-primary transition-colors">FAQ</Link>
          <Link href="#contact" className="px-5 py-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors shadow-md">
            Order a Cake
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-gray-200 p-4 flex flex-col gap-4">
          <Link href="#about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="#menu" onClick={() => setIsOpen(false)}>Menu</Link>
          <Link href="#gallery" onClick={() => setIsOpen(false)}>Gallery</Link>
          <Link href="#faq" onClick={() => setIsOpen(false)}>FAQ</Link>
          <Link href="#contact" onClick={() => setIsOpen(false)} className="text-primary font-bold">Order a Cake</Link>
        </div>
      )}
    </header>
  );
}
