import "@servicenow/sdk/global";
import { RestApi } from "@servicenow/sdk/core";
import { getDashboardData } from "../server/dashboardHandler.js";

export const dashboardApi = RestApi({
  $id: Now.ID["dashboard-api"],
  name: "Financial Dashboard API",
  serviceId: "financial_dashboard",
  shortDescription: "API to retrieve aggregated financial dashboard data",
  consumes: "application/json",
  produces: "application/json",
  enforceAcl: [],
  routes: [
    {
      $id: Now.ID["dashboard-data-route"],
      name: "Get Dashboard Data",
      path: "/data",
      method: "GET",
      script: getDashboardData,
      shortDescription: "Returns all dashboard KPIs, chart data, and project details"
    }
  ]
});
