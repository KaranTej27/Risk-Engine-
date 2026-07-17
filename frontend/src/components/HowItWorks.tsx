"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, ArrowDown } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function HowItWorks() {
  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;

  const steps = [
    { num: "01", title: "Market Data", desc: "Retrieve pricing from API providers." },
    { num: "02", title: "Data Validation", desc: "Check data integrity and alignment." },
    { num: "03", title: "Preprocessing", desc: "Handle missing values and anomalies." },
    { num: "04", title: "Feature Engineering", desc: "Calculate returns and custom indicators." },
    { num: "05", title: "Quantitative Analysis", desc: "Run statistical modeling and PCA." },
    { num: "06", title: "Simulation & Stress", desc: "Generate Monte Carlo market paths." },
    { num: "07", title: "Machine Learning", desc: "Fit predictive volatility regime estimators." },
    { num: "08", title: "Risk Intelligence", desc: "Deliver actionable risk summaries." }
  ];

  return (
    <section id="methodology" className={DesignSystem.classes.sectionContainer}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className={DesignSystem.classes.container}
      >
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <p className={DesignSystem.classes.caption}>Process Flow</p>
          <h2 className={`${DesignSystem.classes.sectionTitle} mt-2 mb-6`}>
            How It Works
          </h2>
          <p className="text-lg text-[#94A3B8]">
            An overview of the Risk Engine computational pipeline. Data flows sequentially through extraction, validation, analysis, and simulation to compute exposure metrics.
          </p>
        </div>

        {/* Pipeline Layout */}
        <div className="relative w-full">
          {/* Desktop Horizontal Line Connector */}
          <div className="hidden lg:block absolute top-[28px] left-[5%] right-[5%] h-[1px] bg-[#2A3441] z-0 pointer-events-none" />

          {/* Grid Layout: Horizontal on desktop, vertical on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                variants={slideUpVariants}
                className="flex flex-col items-center lg:items-start text-center lg:text-left relative group"
              >
                {/* Visual Step Node Indicator */}
                <div className="w-14 h-14 rounded-full bg-[#1A2332] border border-[#2A3441] group-hover:border-[#D4AF37] flex items-center justify-center text-xs font-mono text-[#D4AF37] font-semibold transition-colors duration-300 shadow-md mb-4 z-10">
                  {step.num}
                </div>

                {/* Content */}
                <h3 className="text-sm font-semibold text-white mb-2 tracking-wide group-hover:text-[#D4AF37] transition-colors duration-200">
                  {step.title}
                </h3>
                <p className="text-[11px] text-[#94A3B8] leading-relaxed max-w-[150px]">
                  {step.desc}
                </p>

                {/* Mobile/Tablet Arrow down connector indicator */}
                {idx < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4 text-[#2A3441]">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
