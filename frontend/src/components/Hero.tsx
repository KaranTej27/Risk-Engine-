"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function Hero() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);

  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;
  const fadeInVariants = DesignSystem.animations.fadeIn;

  return (
    <section 
      id="home"
      className="relative w-full h-screen overflow-hidden bg-[#0B0F19] flex items-center justify-center"
      aria-label="Risk Engine Landing Section"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        aria-hidden="true"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Subtle Premium Dark Gradient Overlay */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none" 
        style={{
          background: "radial-gradient(circle at center, rgba(11, 15, 25, 0.45) 0%, rgba(11, 15, 25, 0.85) 60%, rgba(11, 15, 25, 1) 100%)"
        }}
      />

      {/* Centered Content Container - Shifted slightly below vertical center (45% top alignment offset) */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className={`${DesignSystem.classes.container} relative z-20 flex flex-col items-center text-center px-4 md:px-6 mt-12 md:mt-16`}
      >
        {/* Subtitle / Brand Tagline */}
        <motion.div
          variants={fadeInVariants}
          className="mb-4"
        >
          <span 
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/20 shadow-[0_0_15px_rgba(212,175,55,0.05)]"
            style={{ letterSpacing: "0.2em" }}
          >
            AI-Powered Financial Risk Intelligence
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          variants={slideUpVariants}
          className={`${DesignSystem.classes.heroTitle} mb-6 select-none`}
        >
          RISK ENGINE
        </motion.h1>

        {/* Supporting Copy */}
        <motion.p
          variants={fadeInVariants}
          className="max-w-2xl text-lg md:text-xl font-normal text-[#94A3B8] leading-relaxed mb-10"
        >
          Transforming Market Data into Intelligent Decisions.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={fadeInVariants}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Primary CTA */}
          <motion.button
            variants={DesignSystem.animations.buttonHover}
            whileHover="hover"
            whileTap="tap"
            onClick={() => router.push("/dashboard")}
            className={`${DesignSystem.classes.btnPrimary} w-full sm:w-auto gap-2 text-sm uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]`}
            style={{ letterSpacing: "0.1em" }}
          >
            Launch Platform
            <ArrowRight className="w-4 h-4 text-[#0B0F19]" />
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            variants={DesignSystem.animations.buttonHover}
            whileHover="hover"
            whileTap="tap"
            className={`${DesignSystem.classes.btnSecondary} w-full sm:w-auto gap-2 text-sm uppercase tracking-wider focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2A3441]`}
            style={{ letterSpacing: "0.1em" }}
          >
            Explore Research
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Gentle Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 select-none pointer-events-none">
        <span className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] opacity-60">
          Scroll
        </span>
        <div className="animate-bounce duration-1000">
          <ChevronDown className="w-5 h-5 text-[#D4AF37] opacity-80" />
        </div>
      </div>
    </section>
  );
}
