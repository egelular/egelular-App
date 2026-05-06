import { GlideRecord } from "@servicenow/glide";
import { RESTAPIRequest, RESTAPIResponse } from "@servicenow/glide/sn_ws_int";

/**
 * @param {RESTAPIRequest} request
 * @param {RESTAPIResponse} response
 */
export function getDashboardData(request, response) {
  var result = {
    kpis: getKpis(),
    monthlyRevenue: getMonthlyRevenue(),
    projects: getProjects()
  };

  response.setStatus(200);
  response.setBody(result);
}

function getKpis() {
  var totalRevenue = 0;
  var totalSpent = 0;
  var activeProjects = 0;
  var totalProjects = 0;

  var gr = new GlideRecord("x_snc_financial_kp_project");
  gr.query();
  while (gr.next()) {
    totalRevenue += parseFloat(gr.getValue("revenue")) || 0;
    totalSpent += parseFloat(gr.getValue("spent")) || 0;
    totalProjects++;
    if (gr.getValue("status") === "in_progress") {
      activeProjects++;
    }
  }

  var totalProfit = totalRevenue - totalSpent;
  var profitMargin = totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100) : 0;

  return {
    totalRevenue: totalRevenue,
    totalProfit: totalProfit,
    activeProjects: activeProjects,
    profitMargin: Math.round(profitMargin * 10) / 10
  };
}

function getMonthlyRevenue() {
  var data = [];
  var gr = new GlideRecord("x_snc_financial_kp_monthly_revenue");
  gr.orderBy("sort_order");
  gr.query();
  while (gr.next()) {
    data.push({
      month: gr.getValue("month_name"),
      revenue: parseFloat(gr.getValue("revenue")) || 0,
      expenses: parseFloat(gr.getValue("expenses")) || 0,
      profit: parseFloat(gr.getValue("profit")) || 0
    });
  }
  return data;
}

function getProjects() {
  var data = [];
  var gr = new GlideRecord("x_snc_financial_kp_project");
  gr.query();
  while (gr.next()) {
    var budget = parseFloat(gr.getValue("budget")) || 0;
    var spent = parseFloat(gr.getValue("spent")) || 0;
    var revenue = parseFloat(gr.getValue("revenue")) || 0;
    var margin = revenue > 0 ? (((revenue - spent) / revenue) * 100) : 0;

    data.push({
      name: gr.getValue("name"),
      budget: budget,
      spent: spent,
      revenue: revenue,
      margin: Math.round(margin * 10) / 10,
      status: gr.getValue("status")
    });
  }
  return data;
}
