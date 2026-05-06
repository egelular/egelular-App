import React from "react";
import "./BudgetChart.css";

export default function BudgetChart({ projects }) {
  if (!projects || projects.length === 0) return null;

  const maxValue = Math.max(...projects.map(p => Math.max(p.budget, p.spent)));

  return (
    <div className="chart-card chart-card--narrow">
      <div className="chart-card__header">
        <span className="chart-card__title">Budget vs Actual</span>
        <span className="chart-card__subtitle">
          Project budget utilization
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
            {projects.map((p, i) => (
              <div key={i} className="bar-chart__group">
                <div className="bar-chart__bars">
                  <div className="bar bar--budget"
                    style={{ height: `${(p.budget / maxValue) * 100}%` }} />
                  <div className="bar bar--spent"
                    style={{ height: `${(p.spent / maxValue) * 100}%` }} />
                </div>
                <span className="bar-chart__label">{p.name.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="chart-legend">
          <span className="legend-item">
            <i className="legend-dot legend-dot--budget" />budget
          </span>
          <span className="legend-item">
            <i className="legend-dot legend-dot--spent" />spent
          </span>
        </div>
      </div>
    </div>
  );
}
