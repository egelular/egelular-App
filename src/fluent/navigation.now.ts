import "@servicenow/sdk/global";
import { ApplicationMenu, Record } from "@servicenow/sdk/core";

export const financialDashboardMenu = ApplicationMenu({
  $id: Now.ID["financial-dashboard-menu"],
  title: "Financial KPI Dashboard",
  hint: "Financial metrics and project performance tracking",
  description: "Track key financial metrics across all projects",
  active: true,
  order: 100
});

export const dashboardModule = Record({
  $id: Now.ID["financial-dashboard-module"],
  table: "sys_app_module",
  data: {
    title: "Dashboard",
    application: financialDashboardMenu,
    link_type: "DIRECT",
    query: "x_snc_financial_kp_dashboard.do",
    hint: "View the Financial KPI Dashboard",
    active: true,
    order: 100
  }
});
