"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Plus } from "lucide-react";
import Image from "next/image";
import { useModal } from "@/components/modal/ModalProvider";

export function Navigation() {
  const { openModal } = useModal();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileCitiesOpen, setIsMobileCitiesOpen] = useState(false);

  const megaMenuRef = useRef<HTMLDivElement | null>(null);

  /* Close Mega Menu on outside click */
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        megaMenuRef.current &&
        !megaMenuRef.current.contains(event.target as Node)
      ) {
        setIsMegaMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* Navbar background on scroll */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Our Services" },
    { href: "/spaces", label: "Cities", hasMegaMenu: true },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  const states = [
    { name: "Bengaluru", logo: "/mys.jpg", href: "/spaces/bengaluru" },
    { name: "Hyderabad", logo: "/char.jpg", href: "/spaces/hyderabad" },
    { name: "Chennai", logo: "/chen.jpg", href: "/spaces/chennai" },
    { name: "Pune", logo: "/wada.png", href: "/spaces/pune" },
    { name: "NCR Delhi", logo: "/red.jpg", href: "/spaces/ncrdelhi" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary/95 backdrop-blur-xl shadow-lg border-b border-white/20"
          : "bg-primary/90 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/Ally LOGO.png"
              alt="Ally Spaces"
              width={150}
              height={150}
              className="h-8 sm:h-10 md:h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
              link.hasMegaMenu ? (
                <div key={link.label} className="relative" ref={megaMenuRef}>
                  <button
                    onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                    className="flex items-center gap-1 font-medium text-white/90 hover:text-secondary"
                  >
                    Cities
                    <ChevronDown
                      className={`w-4 h-4 transition ${
                        isMegaMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isMegaMenuOpen && (
                    <div className="absolute top-full mt-3 w-80 bg-white rounded-2xl shadow-xl p-3 space-y-2">
                      {states.map((state) => (
                        <Link
                          key={state.name}
                          href={state.href}
                          onClick={() => setIsMegaMenuOpen(false)}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100"
                        >
                          <div className="w-10 h-10 rounded-full overflow-hidden">
                            <img
                              src={state.logo}
                              alt={state.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="font-semibold text-primary hover:text-yellow-500">
                            {state.name}
                          </span>
                        </Link>
                      ))}

                      {/* OTHER CITIES CTA */}
                      <div className="pt-2 border-t">
                        <Button
                          onClick={() => {
                            setIsMegaMenuOpen(false);
                            openModal();
                          }}
                          className="w-full flex items-center gap-2 bg-primary hover:bg-yellow-400 hover:text-black rounded-xl"
                        >
                          <Plus className="w-4 h-4" />
                          Other Cities
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-medium text-white/90 hover:text-secondary"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              onClick={openModal}
              className="btn-book-space px-6 py-2 rounded-lg shadow-lg"
            >
              Book a Space
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white rounded-xl mt-2 p-4 space-y-4">
            {navLinks.map((link) =>
              !link.hasMegaMenu ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block font-medium text-primary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ) : (
                <div key="mobile-cities">
                  <button
                    onClick={() =>
                      setIsMobileCitiesOpen(!isMobileCitiesOpen)
                    }
                    className="flex justify-between w-full font-medium text-primary"
                  >
                    Cities
                    <ChevronDown
                      className={`w-4 h-4 transition ${
                        isMobileCitiesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isMobileCitiesOpen && (
                    <div className="mt-3 pl-4 space-y-3">
                      {states.map((state) => (
                        <Link
                          key={state.name}
                          href={state.href}
                          className="flex items-center gap-3"
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            setIsMobileCitiesOpen(false);
                          }}
                        >
                          <img
                            src={state.logo}
                            className="w-8 h-8 rounded-full"
                            alt={state.name}
                          />
                          <span>{state.name}</span>
                        </Link>
                      ))}

                      {/* MOBILE OTHER CITIES CTA */}
                      <Button
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          setIsMobileCitiesOpen(false);
                          openModal();
                        }}
                        className="w-full mt-2 bg-primary hover:bg-yellow-400 hover:text-black"
                      >
                        Other Cities
                      </Button>
                    </div>
                  )}
                </div>
              )
            )}

            {/* Mobile CTA */}
            <Button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openModal();
              }}
              className="btn-book-space w-full"
            >
              Book a Space
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
