"use client";

import Link from "next/link";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "Find Jobs", href: "/", active: true },
  { label: "Top Companies", href: "#" },
  { label: "Job Tracker", href: "#" },
  { label: "My Calendar", href: "#" },
  { label: "Documents", href: "#" },
  { label: "Messages", href: "#" },
  { label: "Notifications", href: "#" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-border-light sticky top-0 z-50">
      <nav className="max-w-[1440px] mx-auto flex items-center justify-between px-4 sm:px-6 h-[64px]">
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-6 lg:gap-10">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/mainlogo.png"
              alt="TalentVare"
              width={44}
              height={44}
              sizes="44px"
              priority
              className="w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] object-contain"
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`text-[14px] font-medium whitespace-nowrap transition-colors ${
                    link.active
                      ? "text-primary"
                      : "text-text-secondary hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Search + Resume Builder + Avatar */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden md:flex items-center border-b border-border-light hover:border-primary transition-colors pb-1">
            <FiSearch className="text-text-muted w-[16px] h-[16px]" />
            <input
              type="text"
              placeholder="Search"
              className="w-[140px] lg:w-[180px] pl-2 pr-2 py-[2px] text-[13px] bg-transparent focus:outline-none placeholder:text-text-muted"
            />
          </div>

          <Link
            href="#"
            className="hidden sm:inline-flex items-center px-6 py-[8px] text-[13px] font-medium text-white bg-primary rounded-md hover:bg-primary-dark transition-colors"
          >
            Resume Builder
          </Link>

          <button className="w-9 h-9 rounded-full overflow-hidden border border-border-light">
            <Image
              src="/avatar.jpg"
              alt="User"
              width={36}
              height={36}
              sizes="36px"
              className="w-full h-full object-cover"
            />
          </button>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-text-main hover:text-primary transition-colors -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <FiX className="w-5 h-5" />
            ) : (
              <FiMenu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border-light bg-white">
          <ul className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`block px-3 py-2.5 text-[14px] font-medium rounded-lg transition-colors ${
                    link.active
                      ? "text-primary bg-primary/5"
                      : "text-text-main hover:text-primary hover:bg-gray-50"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="px-4 pb-4 space-y-3">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-9 pr-3 py-[9px] text-[13px] border border-border-light rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            <Link
              href="#"
              className="sm:hidden flex items-center justify-center px-5 py-[10px] text-[13px] font-semibold text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Resume Builder
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
