"use client";

import React from "react";
import { DesignSystem } from "@/styles/design-system";

export default function RiskSummary() {
  const metrics = [
    {
      name: "Risk Score",
      value: "62 / 100",
      sub: "Moderate Exposure",
      statusClass: "warning", // warning indicator vertical bar
    },
    {
      name: "VaR (95% 1D)",
      value: "-2.8%",
      sub: "$28,000 portfolio tail limit",
      statusClass: "danger",
    },
    {
      name: "Expected Shortfall (CVaR)",
      value: "-4.1%",
      sub: "Avg loss beyond VaR limit",
      statusClass: "danger",
    },
    {
      name: "Portfolio Volatility",
      value: "18.4%",
      sub: "Annualized std deviation",
      statusClass: "warning",
    },
    {
      name: "Maximum Drawdown",
      value: "-12.6%",
      sub: "Peak-to-trough historical drop",
      statusClass: "danger",
    },
    {
      name: "Sharpe Ratio",
      value: "1.24",
      sub: "Risk-adjusted performance",
      statusClass: "success",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {metrics.map((m) => {
        let typeClass: string = DesignSystem.classes.cardMetric;
        if (m.statusClass === "success") {
          typeClass = DesignSystem.classes.cardMetricSuccess;
        } else if (m.statusClass === "danger") {
          typeClass = DesignSystem.classes.cardMetricDanger;
        }
        
        return (
          <div key={m.name} className={`${typeClass} flex flex-col justify-between text-left`}>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-2">
                {m.name}
              </span>
              <div className="text-2xl font-extrabold text-white font-mono leading-none">
                {m.value}
              </div>
            </div>
            <span className="text-[9px] text-[#94A3B8] mt-3 block leading-normal">
              {m.sub}
            </span>
          </div>
        );
      })}
    </div>
  );
}
