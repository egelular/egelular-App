import React from "react";
import "./ProjectTable.css";

function formatCurrency(value) {
  return "$" + Math.round(value).toLocaleString();
}

function getStatusLabel(status) {
  switch (status) {
    case "in_progress": return "In Progress";
    case "completed": return "Completed";
    case "on_hold": return "On Hold";
    default: return status;
  }
}

export default function ProjectTable({ projects }) {
  if (!projects || projects.length === 0) return null;

  return (
    <div className="project-table-card">
      <div className="project-table-card__header">
        <span className="project-table-card__title">Project Details</span>
        <span className="project-table-card__subtitle">
          Financial breakdown by project
        </span>
      </div>
      <table className="project-table">
        <thead>
          <tr>
            <th>Project</th>
            <th>Budget</th>
            <th>Spent</th>
            <th>Revenue</th>
            <th>Margin</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{formatCurrency(p.budget)}</td>
              <td>{formatCurrency(p.spent)}</td>
              <td>{formatCurrency(p.revenue)}</td>
              <td>{p.margin}%</td>
              <td>
                <span className={`status-badge status-badge--${p.status}`}>
                  {getStatusLabel(p.status)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
