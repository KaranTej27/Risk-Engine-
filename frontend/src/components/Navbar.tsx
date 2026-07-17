"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShieldAlert } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function Navbar() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  const navItems = ["Home", "Platform", "Features", "Research", "About"];

  // Map user-friendly names to element IDs
  const sectionIdMap: Record<string, string> = {
    Home: "home",
    Platform: "platform",
    Features: "features",
    Research: "research",
    About: "about"
  };

  // Scroll listener to toggle background blur/solid state
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver to dynamically highlight active sections on scroll
  useEffect(() => {
    const sectionIds = ["home", "platform", "features", "research", "about"];
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const navMapping: Record<string, string> = {
                home: "Home",
                platform: "Platform",
                features: "Features",
                research: "Research",
                about: "About"
              };
              setActiveItem(navMapping[id]);
            }
          });
        },
        {
          threshold: 0.35, // Trigger when 35% of the section is in view
          rootMargin: "-80px 0px 0px 0px" // offset for fixed navbar
        }
      );

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.el);
        }
      });
    };
  }, []);

  // Smooth scroll handler with offset for fixed Navbar
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      // Update hash in URL cleanly without full page refresh
      window.history.pushState(null, "", `#${id}`);
    }
    setIsMobileMenuOpen(false);
  };

  const handleLaunchDashboard = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/dashboard");
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        aria-label="Primary Navigation"
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ease-in-out border-b ${
          isScrolled
            ? "bg-[#0B0F19]/80 backdrop-blur-md border-[#2A3441]/80 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className={`${DesignSystem.classes.container} flex items-center justify-between`}>
          {/* Logo Section */}
          <div 
            onClick={(e) => handleScrollTo(e as any, "home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-md bg-[#1A2332] border border-[#2A3441] shadow-[0_0_15px_rgba(212,175,55,0.1)] group-hover:border-[#D4AF37] transition-colors duration-300">
              <ShieldAlert className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
            </div>
            <span
              className="text-lg font-extrabold tracking-wider uppercase text-white"
              style={{ letterSpacing: "0.15em" }}
            >
              RISK ENGINE
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-4">
            {navItems.map((item) => {
              const targetId = sectionIdMap[item];
              return (
                <a
                  key={item}
                  href={`#${targetId}`}
                  onClick={(e) => handleScrollTo(e, targetId)}
                  className={`${DesignSystem.classes.navLinkPremium} ${
                    activeItem === item ? "text-white active" : "text-[#94A3B8]"
                  } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19] rounded`}
                  aria-current={activeItem === item ? "page" : undefined}
                >
                  {item}
                </a>
              );
            })}
          </div>

          {/* CTA & Mobile Toggle Button */}
          <div className="flex items-center gap-4">
            <motion.button
              variants={DesignSystem.animations.buttonHover}
              whileHover="hover"
              whileTap="tap"
              onClick={handleLaunchDashboard}
              className={`${DesignSystem.classes.btnPrimary} hidden md:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]`}
            >
              Launch Platform
            </motion.button>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 md:hidden text-[#94A3B8] hover:text-white transition-colors duration-200 border border-[#2A3441] rounded bg-[#1A2332]/50 hover:bg-[#1A2332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={DesignSystem.animations.fadeIn}
            className="fixed inset-0 z-40 bg-[#0B0F19]/95 backdrop-blur-lg md:hidden flex flex-col pt-24 px-6 pb-8 border-b border-[#2A3441]"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item) => {
                const targetId = sectionIdMap[item];
                return (
                  <a
                    key={item}
                    href={`#${targetId}`}
                    onClick={(e) => handleScrollTo(e, targetId)}
                    className={`text-2xl font-semibold tracking-wide py-2 border-b border-[#2A3441]/50 ${
                      activeItem === item ? "text-[#D4AF37]" : "text-[#94A3B8]"
                    } focus:outline-none focus:text-[#D4AF37]`}
                  >
                    {item}
                  </a>
                );
              })}
              <div className="pt-8">
                <button
                  className={`${DesignSystem.classes.btnPrimary} w-full py-4 text-lg`}
                  onClick={handleLaunchDashboard}
                >
                  Launch Platform
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
