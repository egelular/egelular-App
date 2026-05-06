import React from "react";
import "./KpiCards.css";

function formatCurrency(value) {
  return "$" + Math.round(value).toLocaleString();
}

export default function KpiCards({ kpis }) {
  const cards = [
    { title: "Total Revenue", value: formatCurrency(kpis.totalRevenue), icon: "💰" },
    { title: "Total Profit", value: formatCurrency(kpis.totalProfit), icon: "📈" },
    { title: "Active Projects", value: String(kpis.activeProjects), icon: "📋" },
    { title: "Profit Margin", value: String(kpis.profitMargin) + "%", icon: "💹" }
  ];

  return (
    <div className="kpi-cards">
      {cards.map((kpi, index) => (
        <div key={index} className="kpi-card">
          <div className="kpi-card__header">
            <span className="kpi-card__title">{kpi.title}</span>
            <span className="kpi-card__icon">{kpi.icon}</span>
          </div>
          <div className="kpi-card__content">
            <span className="kpi-card__value">{kpi.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
