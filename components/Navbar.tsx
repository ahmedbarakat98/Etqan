"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import logo from "../public/icon.png";
import Link from "next/link";
import { usePathname } from 'next/navigation'
import { accent } from "@/lib/accents";

const menuItems = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "Etqan Academy", ariaLabel: "Etqan Academy", link: "/etqan-academy" },
  { label: "Products", ariaLabel: "Products", link: "/Products" },
  { label: "About", ariaLabel: "Learn about us", link: "/about" },
  { label: "Services", ariaLabel: "View our services", link: "/services" },
  
];

const Navbar: React.FC = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname()

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // scrolling down
        setShow(false);
      } else {
        // scrolling up
        setShow(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-[9999] px-4 pt-4 transition-transform duration-300 ${
        show || isMenuOpen ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="bg-black border-blue-500/20 border-2 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-8 py-5 border-b border-sky-500/10">
          {/* Logo */}
          <Link href="/" aria-label="Etqan home" className="flex items-center gap-3">
            <Image
              src={logo}
              alt="Logo"
              width={150}
              height={150}
              className="w-13"
            />
            {/* </div> */}
            <div>
              <div className="text-sky-300 font-bold tracking-wide">ETQAN</div>
              <div className="text-slate-400 text-xs">Geospatial Solutions</div>
            </div>
          </Link>

          {/* Links */}
          <div className="hidden md:flex px-4 items-center gap-8 text-slate-200 text-md font-bold">
            <Link href="/" className={`cursor-pointer ${pathname === '/' ? 'active' : ''} hover:text-sky-300`}>
              Home
            </Link>
            <Link
              href="/etqan-academy"
              className={`cursor-pointer ${pathname === '/etqan-academy' ? 'active' : ''} hover:text-sky-300`}
            >
              ETQAN Academy
            </Link>
            <Link
              href="/Products"
              className={`cursor-pointer ${pathname === '/Products' ? 'active' : ''} hover:text-sky-300`}
            >
              Products
            </Link>
            <Link href="/about" className={`cursor-pointer ${pathname === '/about' ? 'active' : ''} hover:text-sky-300`}>
              About
            </Link>
            <Link
              href="/services"
              className={`cursor-pointer ${pathname === '/services' ? 'active' : ''} hover:text-sky-300`}
            >
              Services
            </Link>
          </div>

          <button
            type="button"
            className={`menu-toggle md:hidden ${isMenuOpen ? "is-open" : ""}`}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          {/* Button */}
          <Link href="/contact" className="bg-sky-500 hidden md:flex md:text-sm hover:bg-sky-300 text-white font-semibold px-5 py-2.5 rounded-xl transition">
            Get Contact
          </Link>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          inert={!isMenuOpen}
          className={`mobile-menu md:hidden ${isMenuOpen ? "is-open" : ""}`}
        >
          <div className="overflow-hidden">
            <ul className="px-6 pt-4">
              {menuItems.map(({ label, link }, i) => (
                <li key={link} style={{ ...accent(i), "--i": i } as React.CSSProperties}>
                  <Link
                    href={link}
                    onClick={() => setIsMenuOpen(false)}
                    aria-current={pathname === link ? "page" : undefined}
                    className="mobile-menu-link"
                  >
                    <span className="tint-text text-sm font-semibold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="px-6 pb-6 pt-3">
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mobile-menu-cta block rounded-xl bg-gradient-to-r from-sky-500 via-teal-400 to-violet-500 py-3 text-center font-semibold text-white"
              >
                Get Contact
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
