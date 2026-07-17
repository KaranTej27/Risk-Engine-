"use client";

import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function MachineLearning() {
  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;

  const features = [
    { name: "Volatility Forecasting", desc: "Predict structural regime shifts using predictive estimators." },
    { name: "Risk Classification", desc: "Categorize market asset returns into distinct hazard cohorts." },
    { name: "Market Regime Detection", desc: "Identify high-risk and low-risk environments using clustering." },
    { name: "Probability of Large Loss", desc: "Forecast tail-risk outcomes under severe market stress." },
    { name: "Feature Importance", desc: "Understand parameters driving predictive output configurations." },
    { name: "Explainable AI (XAI)", desc: "Expose SHAP models outputs to eliminate black-box risk." }
  ];

  return (
    <section className={DesignSystem.classes.sectionContainer}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className={`${DesignSystem.classes.container} grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
      >
        {/* Left Side: Equation block */}
        <motion.div
          variants={slideUpVariants}
          className="lg:col-span-5 flex flex-col items-center gap-6 p-8 bg-[#1A2332] border border-[#2A3441] rounded-[10px] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
        >
          {/* Card 1 */}
          <div className="w-full p-4 bg-[#111827] border border-[#2A3441]/50 rounded text-center">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Traditional Model Core</span>
            <span className="text-sm font-semibold text-white">Quantitative Finance</span>
          </div>

          {/* Plus icon */}
          <Plus className="w-6 h-6 text-[#D4AF37]" />

          {/* Card 2 */}
          <div className="w-full p-4 bg-[#111827] border border-[#2A3441]/50 rounded text-center">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Predictive Enhancements</span>
            <span className="text-sm font-semibold text-white">Machine Learning</span>
          </div>

          <div className="text-xl font-bold text-white uppercase text-[12px] tracking-wider">=</div>

          {/* Final Output Card */}
          <div className="w-full p-5 bg-[#0B0F19] border border-[#D4AF37]/50 rounded text-center shadow-[0_0_20px_rgba(212,175,55,0.1)]">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block mb-1">Adaptive System</span>
            <span className="text-lg font-bold text-white">Risk Intelligence</span>
          </div>
        </motion.div>

        {/* Right Side: Copy & List */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <p className={DesignSystem.classes.caption}>Machine Learning Layer</p>
          <h2 className={DesignSystem.classes.sectionTitle}>
            Beyond Traditional Risk Models.
          </h2>
          <p className="text-base text-[#94A3B8] leading-relaxed">
            Machine learning will complement traditional quantitative metrics rather than replace them. Instead of trying to predict exact stock returns—which is highly noisy and speculative—the machine learning layer targets structural risk properties, volatility patterns, and regime classifications.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-white">{f.name}</span>
                <span className="text-xs text-[#94A3B8] leading-relaxed">{f.desc}</span>
              </div>
            ))}
          </div>
        </div>

      </motion.div>
    </section>
  );
}
