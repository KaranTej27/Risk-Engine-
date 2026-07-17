"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function FinalCTA() {
  const router = useRouter();
  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;

  return (
    <section className="relative w-full py-24 md:py-32 bg-[#0B0F19] overflow-hidden border-b border-[#2A3441]">
      {/* Background soft glow overlay */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-30" 
        style={{
          background: "radial-gradient(circle at center, rgba(212, 175, 55, 0.05) 0%, transparent 60%)"
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className={`${DesignSystem.classes.container} relative z-10 flex flex-col items-center text-center`}
      >
        <motion.h2 
          variants={slideUpVariants}
          className={`${DesignSystem.classes.sectionTitle} text-4xl md:text-5xl font-extrabold mb-6`}
        >
          See Risk Clearly.
        </motion.h2>

        <motion.p 
          variants={slideUpVariants}
          className="max-w-2xl text-lg text-[#94A3B8] leading-relaxed mb-10"
        >
          Analyze markets, understand exposure, and explore financial risk through quantitative intelligence. Build models that scale.
        </motion.p>

        <motion.div 
          variants={slideUpVariants}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <motion.button
            variants={DesignSystem.animations.buttonHover}
            whileHover="hover"
            whileTap="tap"
            onClick={() => router.push("/dashboard")}
            className={`${DesignSystem.classes.btnPrimary} w-full sm:w-auto gap-2 text-sm uppercase tracking-wider focus:outline-none`}
            style={{ letterSpacing: "0.1em" }}
          >
            Launch Risk Engine
            <ArrowRight className="w-4 h-4 text-[#0B0F19]" />
          </motion.button>

          <motion.button
            variants={DesignSystem.animations.buttonHover}
            whileHover="hover"
            whileTap="tap"
            disabled
            className={`${DesignSystem.classes.btnSecondary} w-full sm:w-auto gap-2 text-sm uppercase tracking-wider focus:outline-none`}
            style={{ letterSpacing: "0.1em" }}
          >
            Explore Research
            <BookOpen className="w-4 h-4 text-[#94A3B8]" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}
