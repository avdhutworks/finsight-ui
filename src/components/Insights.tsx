import { useEffect, useState } from "react";
import { getInsights } from "../api/api";

export default function Insights() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    const res = await getInsights();
    setData(res);
  };

  type Merchant = {
    key: string;
    value: number;
  };

  if (!data) return <div className="card loader">📊 Analyzing your spending...</div>;

  return (
    <div className="card">
      <h2>Financial Insights</h2>

      <h3>Top Merchants</h3>
      <ul>
        {data.topMerchants?.map((item: Merchant, i: number) => (
          <li key={i}>
            {item.key}: ₹{item.value}
          </li>
        ))}
      </ul>

      <h3>Insights</h3>
      <ul>
        {data.ruleInsights?.map((insight: string, i: number) => (
          <li key={i}>{insight}</li>
        ))}
      </ul>

      <p><b>AI Insight:</b> {data.aiInsights}</p>
    </div>
  );
}