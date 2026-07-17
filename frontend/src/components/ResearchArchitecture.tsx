"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function ResearchArchitecture() {
  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;

  const topics = [
    { area: "Financial Risk Management", ref: "Risk measurements metrics models." },
    { area: "Modern Portfolio Theory", ref: "Harry Markowitz asset allocation structures." },
    { area: "Value at Risk (VaR)", ref: "Normal parametric and historical simulations." },
    { area: "Expected Shortfall (CVaR)", ref: "Subadditive coherent risk measures calculation." },
    { area: "Monte Carlo Methods", desc: "Stochastic path projections." },
    { area: "Statistical Modeling", desc: "Covariance shrinkage, PCA matrix analysis." },
    { area: "Machine Learning", desc: "Volatility forecasting regimes." },
    { area: "Explainable AI (XAI)", desc: "SHAP value risk parameter attribution." }
  ];

  return (
    <section id="research" className={DesignSystem.classes.sectionContainer}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className={`${DesignSystem.classes.container} grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
      >
        {/* Left Content */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-left">
          <p className={DesignSystem.classes.caption}>Academic Foundation</p>
          <h2 className={DesignSystem.classes.sectionTitle}>
            Built on Research.<br />Designed for Real Markets.
          </h2>
          <p className="text-base text-[#94A3B8] leading-relaxed">
            Risk Engine operates on empirical validation, applying statistical models to financial asset distributions. The library implementation incorporates research-backed models across portfolio optimization, Monte Carlo path generations, and explainable feature attributions.
          </p>

          <div className="pt-2">
            <button 
              disabled
              className={`${DesignSystem.classes.btnSecondary} gap-2 focus:outline-none`}
            >
              <BookOpen className="w-4 h-4 text-[#D4AF37]" />
              Explore Research
            </button>
          </div>
        </div>

        {/* Right list/grid */}
        <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {topics.map((topic, i) => (
            <motion.div
              key={i}
              variants={slideUpVariants}
              whileHover="hover"
              className="p-5 bg-[#1A2332] border border-[#2A3441] rounded-[8px] hover:border-[#D4AF37] transition-colors duration-300"
            >
              <span className="text-[10px] text-[#D4AF37] font-semibold block uppercase tracking-wider mb-2">Core Area</span>
              <h3 className="text-sm font-semibold text-white mb-1">{topic.area}</h3>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
