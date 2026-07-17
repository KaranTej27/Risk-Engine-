"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Briefcase, 
  Percent, 
  Activity, 
  AlertTriangle, 
  Cpu, 
  Eye, 
  History 
} from "lucide-react";
import { DesignSystem } from "@/styles/design-system";

export default function Capabilities() {
  const containerVariants = DesignSystem.animations.staggerContainer;
  const slideUpVariants = DesignSystem.animations.slideUp;

  const capabilities = [
    {
      title: "Stock Analysis",
      description: "Analyze individual assets using historical returns, volatility, drawdowns, technical features, and quantitative risk indicators.",
      icon: <TrendingUp className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      title: "Portfolio Intelligence",
      description: "Analyze multi-asset portfolios, correlations, covariance, diversification, concentration, and overall portfolio exposure.",
      icon: <Briefcase className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      title: "Risk Metrics",
      description: "Calculate standard metrics including Value at Risk (VaR), Conditional VaR (CVaR) / Expected Shortfall, Volatility, Sharpe and Sortino ratios, Beta, Alpha, and Maximum Drawdown.",
      icon: <Percent className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      title: "Monte Carlo Simulation",
      description: "Simulate thousands of potential market scenarios and visualize possible future portfolio or asset outcomes using path generation.",
      icon: <Activity className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      title: "Stress Testing",
      description: "Evaluate portfolio behavior under hypothetical adverse market conditions, historical crashes, and extreme tail risk scenarios.",
      icon: <AlertTriangle className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      title: "Machine Learning",
      description: "Use predictive models for volatility estimation, risk classification, market regime analysis, and probability of significant loss.",
      icon: <Cpu className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      title: "Explainable AI",
      description: "Provide interpretable model outputs, feature importance mappings, and SHAP metrics so users understand key risk drivers.",
      icon: <Eye className="w-5 h-5 text-[#D4AF37]" />,
    },
    {
      title: "Backtesting",
      description: "Evaluate risk models and analytical allocation strategies against historical market data with detailed performance reporting.",
      icon: <History className="w-5 h-5 text-[#D4AF37]" />,
    },
  ];

  return (
    <section id="features" className={DesignSystem.classes.sectionContainer}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className={DesignSystem.classes.container}
      >
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <p className={DesignSystem.classes.caption}>Platform Features</p>
          <h2 className={`${DesignSystem.classes.sectionTitle} mt-2 mb-6`}>
            Core Platform Capabilities
          </h2>
          <p className="text-lg text-[#94A3B8] leading-relaxed">
            Designed as a professional quantitative terminal. These capabilities represent the operational architecture of the Risk Engine library.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((item, idx) => (
            <motion.div
              key={idx}
              variants={slideUpVariants}
              whileHover="hover"
              whileTap="tap"
              className="p-6 bg-[#1A2332] border border-[#2A3441] rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:border-[#D4AF37] transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-center w-10 h-10 rounded bg-[#111827] border border-[#2A3441] mb-6">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
