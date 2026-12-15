
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const navigationLinks = [
  { label: "Explore courses", href: "/courses" },
  { label: "Find teachers", href: "/teachers" },
  { label: "Become a teacher", href: "/teach" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5EAE4] bg-[#F7F8F5]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Everglim home"
          className="group flex shrink-0 items-center"
        >
            <Image src="/logo/logo.webp" alt="Everglim Logo" width={150} height={40} />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#68716B] transition-colors duration-200 hover:text-[#2AAF50]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/login"
            className="text-[14px] font-semibold text-[#1A1D1C] transition-colors hover:text-[#2AAF50]"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#2AAF50] px-5 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#249646] hover:shadow-md"
          >
            Get started
            <ArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#1A1D1C] transition-colors hover:bg-[#EAF5ED] md:hidden"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E5EAE4] bg-[#F7F8F5] px-5 pb-6 pt-4 md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-[#E5EAE4] py-4 text-[15px] font-medium text-[#1A1D1C] transition-colors hover:text-[#2AAF50]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <Link
              href="/login"
              onClick={closeMenu}
              className="flex h-11 items-center justify-center rounded-full border border-[#DDE4DC] text-[14px] font-semibold text-[#1A1D1C] transition-colors hover:bg-white"
            >
              Log in
            </Link>

            <Link
              href="/register"
              onClick={closeMenu}
              className="flex h-11 items-center justify-center gap-2 rounded-full bg-[#2AAF50] text-[14px] font-semibold text-white transition-colors hover:bg-[#249646]"
            >
              Get started
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
