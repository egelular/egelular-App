import React, { useEffect, useState } from "react";
import KpiCards from "./components/KpiCards";
import RevenueChart from "./components/RevenueChart";
import BudgetChart from "./components/BudgetChart";
import ProjectTable from "./components/ProjectTable";
import { fetchDashboardData } from "./services/DashboardService";
import "./app.css";

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData()
      .then(result => { setData(result); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, []);

  if (loading) return <div className="dashboard"><p>Loading dashboard data...</p></div>;
  if (error) return <div className="dashboard"><p className="dashboard__error">Error: {error}</p></div>;

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1 className="dashboard__title">Financial Dashboard</h1>
        <p className="dashboard__subtitle">
          Track key financial metrics across all projects
        </p>
      </div>
      <KpiCards kpis={data.kpis} />
      <div className="dashboard__charts">
        <RevenueChart data={data.monthlyRevenue} />
        <BudgetChart projects={data.projects} />
      </div>
      <ProjectTable projects={data.projects} />
    </div>
  );
}
