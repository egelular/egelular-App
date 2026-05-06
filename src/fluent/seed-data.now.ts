import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// Project seed data
export const project1 = Record({
  $id: Now.ID["project-website-redesign"],
  table: "x_snc_financial_kp_project",
  data: { name: "Website Redesign", budget: 75000, spent: 45000, revenue: 82000, status: "in_progress" }
});

export const project2 = Record({
  $id: Now.ID["project-mobile-app"],
  table: "x_snc_financial_kp_project",
  data: { name: "Mobile App Development", budget: 120000, spent: 120000, revenue: 150000, status: "completed" }
});

export const project3 = Record({
  $id: Now.ID["project-marketing"],
  table: "x_snc_financial_kp_project",
  data: { name: "Marketing Campaign", budget: 50000, spent: 38000, revenue: 68000, status: "in_progress" }
});

export const project4 = Record({
  $id: Now.ID["project-database"],
  table: "x_snc_financial_kp_project",
  data: { name: "Database Migration", budget: 85000, spent: 62000, revenue: 85000, status: "in_progress" }
});

export const project5 = Record({
  $id: Now.ID["project-ecommerce"],
  table: "x_snc_financial_kp_project",
  data: { name: "E-commerce Platform", budget: 200000, spent: 200000, revenue: 280000, status: "completed" }
});

// Monthly revenue seed data
export const rev_jan = Record({
  $id: Now.ID["revenue-jan"],
  table: "x_snc_financial_kp_monthly_revenue",
  data: { month_name: "Jan", year: 2024, revenue: 45000, expenses: 30000, profit: 15000, sort_order: 1 }
});

export const rev_feb = Record({
  $id: Now.ID["revenue-feb"],
  table: "x_snc_financial_kp_monthly_revenue",
  data: { month_name: "Feb", year: 2024, revenue: 52000, expenses: 35000, profit: 17000, sort_order: 2 }
});

export const rev_mar = Record({
  $id: Now.ID["revenue-mar"],
  table: "x_snc_financial_kp_monthly_revenue",
  data: { month_name: "Mar", year: 2024, revenue: 61000, expenses: 38000, profit: 23000, sort_order: 3 }
});

export const rev_apr = Record({
  $id: Now.ID["revenue-apr"],
  table: "x_snc_financial_kp_monthly_revenue",
  data: { month_name: "Apr", year: 2024, revenue: 58000, expenses: 40000, profit: 18000, sort_order: 4 }
});

export const rev_may = Record({
  $id: Now.ID["revenue-may"],
  table: "x_snc_financial_kp_monthly_revenue",
  data: { month_name: "May", year: 2024, revenue: 72000, expenses: 42000, profit: 30000, sort_order: 5 }
});

export const rev_jun = Record({
  $id: Now.ID["revenue-jun"],
  table: "x_snc_financial_kp_monthly_revenue",
  data: { month_name: "Jun", year: 2024, revenue: 80000, expenses: 45000, profit: 35000, sort_order: 6 }
});
