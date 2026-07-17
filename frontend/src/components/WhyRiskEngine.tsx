"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart3, ShieldAlert, Cpu } from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function WhyRiskEngine() {
  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;
  const cardHover = DesignSystem.animations.hoverLift;

  const cards = [
    {
      title: "Market Intelligence",
      description: "Analyze historical and current market data to understand volatility, trends, and changing market conditions.",
      icon: <BarChart3 className="w-6 h-6 text-[#D4AF37]" />,
    },
    {
      title: "Risk Quantification",
      description: "Measure financial risk using quantitative metrics including Value at Risk, Expected Shortfall, volatility, beta, and drawdown.",
      icon: <ShieldAlert className="w-6 h-6 text-[#D4AF37]" />,
    },
    {
      title: "Intelligent Analysis",
      description: "Combine quantitative finance, statistical analysis, and machine learning to identify complex patterns in financial risk.",
      icon: <Cpu className="w-6 h-6 text-[#D4AF37]" />,
    },
  ];

  return (
    <section id="about" className={DesignSystem.classes.sectionContainer}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className={DesignSystem.classes.container}
      >
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <motion.p 
            variants={slideUpVariants}
            className={DesignSystem.classes.caption}
          >
            Why Risk Engine
          </motion.p>
          <motion.h2 
            variants={slideUpVariants}
            className={`${DesignSystem.classes.sectionTitle} mt-2 mb-6`}
          >
            Understand Risk.<br />Before Risk Becomes Loss.
          </motion.h2>
          <motion.p 
            variants={slideUpVariants}
            className="text-lg text-[#94A3B8] leading-relaxed"
          >
            Financial markets move quickly and uncertainty is unavoidable. Risk Engine transforms complex market data into clear, quantitative insights designed to help users understand market exposure, portfolio risk, and potential downside.
          </motion.p>
        </div>

        {/* 3 Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={slideUpVariants}
              whileHover="hover"
              whileTap="tap"
              custom={i}
              className={`${DesignSystem.classes.cardPremium} flex flex-col justify-between h-full`}
            >
              <div>
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#111827] border border-[#2A3441] mb-6">
                  {card.icon}
                </div>
                <h3 className={`${DesignSystem.classes.cardTitle} mb-4`}>
                  {card.title}
                </h3>
                <p className={`${DesignSystem.classes.bodyText} text-sm`}>
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
