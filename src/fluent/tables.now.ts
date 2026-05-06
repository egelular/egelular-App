import "@servicenow/sdk/global";
import { Table, StringColumn, DecimalColumn, IntegerColumn } from "@servicenow/sdk/core";

export const x_snc_financial_kp_project = Table({
  name: "x_snc_financial_kp_project",
  label: "Financial Project",
  display: "name",
  allow_web_service_access: true,
  accessible_from: "public",
  actions: ["create", "read", "update", "delete"],
  schema: {
    name: StringColumn({ label: "Project Name", maxLength: 100, mandatory: true }),
    budget: DecimalColumn({ label: "Budget", mandatory: true }),
    spent: DecimalColumn({ label: "Spent", mandatory: true }),
    revenue: DecimalColumn({ label: "Revenue", mandatory: true }),
    status: StringColumn({
      label: "Status",
      maxLength: 40,
      dropdown: "dropdown_with_none",
      choices: {
        in_progress: { label: "In Progress", sequence: 0 },
        completed: { label: "Completed", sequence: 1 },
        on_hold: { label: "On Hold", sequence: 2 }
      },
      default: "in_progress"
    })
  }
});

export const x_snc_financial_kp_monthly_revenue = Table({
  name: "x_snc_financial_kp_monthly_revenue",
  label: "Monthly Revenue",
  allow_web_service_access: true,
  accessible_from: "public",
  actions: ["create", "read", "update", "delete"],
  schema: {
    month_name: StringColumn({ label: "Month", maxLength: 20, mandatory: true }),
    year: IntegerColumn({ label: "Year", mandatory: true, default: "2024" }),
    revenue: DecimalColumn({ label: "Revenue", mandatory: true }),
    expenses: DecimalColumn({ label: "Expenses", mandatory: true }),
    profit: DecimalColumn({ label: "Profit", mandatory: true }),
    sort_order: IntegerColumn({ label: "Sort Order", default: "0" })
  }
});
