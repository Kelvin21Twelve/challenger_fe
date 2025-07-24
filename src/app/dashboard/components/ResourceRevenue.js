import { useState } from "react";
import {
  Pie,
  Cell,
  Legend,
  Tooltip,
  PieChart,
  ResponsiveContainer,
} from "recharts";

import { ChartCardContainer } from "./ChartCardContainer";

export function ResourceRevenue({ data }) {
  const [width, setWidth] = useState(0);

  const { jobs_assigned, jobs_done, jobs_total } = data || {};

  const chartData = [
    {
      name: "Job Assigned",
      value: jobs_assigned || 0,
      color: "#dc3912",
    },
    {
      name: "Job Completed",
      value: jobs_done || 0,
      color: "#3871cf",
    },
    {
      name: "Total Jobs",
      value: jobs_total - (jobs_assigned + jobs_done),
      color: "#f4b400",
    },
  ];

  return (
    <ChartCardContainer label="Revenue Sources">
      <div>
        <div className="pb-5 pt-0">
          <div className="text-sm font-bold text-[#757575]">
            My Daily Actives
          </div>
        </div>
        <div ref={(ref) => setWidth(ref?.clientWidth || 0)}>
          <ResponsiveContainer width={width} height={200}>
            <PieChart width={500} height={500}>
              <Legend
                align="right"
                layout="vertical"
                verticalAlign="middle"
                wrapperStyle={{ paddingLeft: 8 }}
              />

              <Tooltip />

              <Pie data={chartData} dataKey="value">
                {chartData.map((item) => (
                  <Cell key={`cell-${item.name}`} fill={item.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ChartCardContainer>
  );
}
