import "@servicenow/sdk/global";
import { UiPage } from "@servicenow/sdk/core";
import page from "../../client/index.html";

export const financial_dashboard = UiPage({
  $id: Now.ID["financial-dashboard"],
  endpoint: "x_snc_financial_kp_dashboard.do",
  html: page,
  direct: true
});
