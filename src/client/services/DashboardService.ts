const API_URL = "/api/x_snc_financial_kp/financial_dashboard/data";

export async function fetchDashboardData() {
  const response = await fetch(API_URL, {
    headers: {
      "Accept": "application/json",
      "X-UserToken": (window as any).g_ck
    }
  });
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  const data = await response.json();
  return data.result || data;
}
