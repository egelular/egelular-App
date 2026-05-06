import React from "react";
import "./RevenueChart.css";

export default function RevenueChart({ data }) {
  if (!data || data.length === 0) return null;

  const maxValue = Math.max(...data.map(d => Math.max(d.revenue, d.expenses, d.profit)));

  return (
    <div className="chart-card chart-card--wide">
      <div className="chart-card__header">
        <span className="chart-card__title">Revenue Overview</span>
        <span className="chart-card__subtitle">
          Monthly revenue, expenses, and profit trends
        </span>
      </div>
      <div className="chart-card__body">
        <div className="bar-chart">
          <div className="bar-chart__y-axis">
            <span>{maxValue}</span>
            <span>{Math.round(maxValue * 0.75)}</span>
            <span>{Math.round(maxValue * 0.5)}</span>
            <span>{Math.round(maxValue * 0.25)}</span>
            <span>0</span>
          </div>
          <div className="bar-chart__content">
            {data.map((d, i) => (
              <div key={i} className="bar-chart__group">
                <div className="bar-chart__bars">
                  <div className="bar bar--revenue"
                    style={{ height: `${(d.revenue / maxValue) * 100}%` }} />
                  <div className="bar bar--expenses"
                    style={{ height: `${(d.expenses / maxValue) * 100}%` }} />
                  <div className="bar bar--profit"
                    style={{ height: `${(d.profit / maxValue) * 100}%` }} />
                </div>
                <span className="bar-chart__label">{d.month}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="chart-legend">
          <span className="legend-item"><i className="legend-dot legend-dot--revenue" />revenue</span>
          <span className="legend-item"><i className="legend-dot legend-dot--expenses" />expenses</span>
          <span className="legend-item"><i className="legend-dot legend-dot--profit" />profit</span>
        </div>
      </div>
    </div>
  );
}
