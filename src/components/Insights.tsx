import { useEffect, useState } from "react";
import { getInsights } from "../api/api";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { Legend } from "recharts";

type Merchant = {
  key: string;
  value: number;
};

type InsightsData = {
  categoryTotals: Record<string, number>;
  topMerchants: Merchant[];
  ruleInsights: string[];
  aiInsights: string;
};

export default function Insights() {
  const [data, setData] = useState<InsightsData | null>(null);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      const res = await getInsights();
      setData(res);
    } catch (error) {
      console.error("Error loading insights:", error);
    }
  };

  const COLORS = [
    "#4f46e5", // indigo
    "#22c55e", // green
    "#f59e0b", // yellow
    "#ef4444", // red
    "#06b6d4", // cyan
    "#a855f7", // purple
  ];

  if (!data) {
    return <div className="card loader">📊 Analyzing your spending...</div>;
  }

  const chartData = Object.entries(data.categoryTotals).map(
    ([key, value]) => ({
      name: key,
      value,
    })
  );

  const totalSpend = Object.values(data.categoryTotals).reduce(
    (sum, val) => sum + val,
    0
  );

  const topCategory =
    Object.entries(data.categoryTotals).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    "N/A";

  return (
    <div className="card">
      <h2>Financial Insights</h2>

      <div className="summary">
        <div className="card-box">
          <p>Total Spend</p>
          <h3>₹{Math.round(totalSpend)}</h3>
        </div>

        <div className="card-box">
          <p>Top Category</p>
          <h3>{topCategory}</h3>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <PieChart width={250} height={250}>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
          >
            {chartData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `₹${value}`} />
          <Legend />
        </PieChart>
      </div>

      <h3>Top Merchants</h3>
      <ul>
        {Array.isArray(data.topMerchants) &&
          data.topMerchants.map((item: Merchant, i: number) => (
            <li key={i}>
              {item.key}: ₹{Math.round(item.value)}
            </li>
          ))}
      </ul>

      <h3>Insights</h3>
      <ul>
        {data.ruleInsights?.map((insight, i) => (
          <li key={i}>{insight}</li>
        ))}
      </ul>

      <h3>Smart Suggestions</h3>
      <p style={{ whiteSpace: "pre-line" }}>{data.aiInsights}</p>
    </div>
  );
}