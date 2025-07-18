import { useState } from "react";
import {
  Bar,
  XAxis,
  YAxis,
  Legend,
  Tooltip,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { ChartCardContainer } from "./ChartCardContainer";

export function EarningsOverview() {
  const [width, setWidth] = useState(0);

  const data = [
    {
      name: "January",
      new_parts_sales: 2,
      used_parts_sales: 6,
      new_parts_purchases: 5,
      used_parts_purchases: 7,
    },
    {
      name: "February",
      new_parts_sales: 2,
      used_parts_sales: 6,
      new_parts_purchases: 5,
      used_parts_purchases: 7,
    },
    {
      name: "March",
      new_parts_sales: 2,
      used_parts_sales: 6,
      new_parts_purchases: 5,
      used_parts_purchases: 7,
    },
  ];

  return (
    <ChartCardContainer label="Earnings Overview">
      <div>
        <div className="pb-5 pt-0 font-medium">
          <div className="text-base text-[#757575]">Company Performance</div>
          <div className="text-sm text-[#bdbdbd]">
            Spare Parts Purchase and sales: 2025
          </div>
        </div>
        <div
          ref={(ref) => setWidth(ref?.clientWidth || 0)}
          style={{ marginLeft: -44 }}
        >
          <ResponsiveContainer width={width} height={200}>
            <BarChart width={500} height={300} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Legend
                layout="vertical"
                align="right"
                verticalAlign="middle"
                wrapperStyle={{ paddingLeft: 40 }}
              />
              <Tooltip />
              <Bar
                fill="#4285f4"
                name="New spare parts purchase"
                dataKey="new_parts_purchases"
              />
              <Bar
                fill="#db4437"
                name="New spare parts sales"
                dataKey="new_parts_sales"
              />
              <Bar
                fill="#f4b400"
                name="Used spare parts purchase"
                dataKey="used_parts_purchases"
              />
              <Bar
                fill="#0f9d58"
                name="Used spare parts sales"
                dataKey="used_parts_sales"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ChartCardContainer>
  );
}
