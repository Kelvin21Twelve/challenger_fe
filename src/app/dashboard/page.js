"use client";

import { Typography } from "antd";

import { StatisticsCard } from "./components/StatisticsCard";
import { ResourceRevenue } from "./components/ResourceRevenue";
import { EarningsOverview } from "./components/EarningsOverview";

const { Title } = Typography;

export default function Page() {
  return (
    <div>
      <Title level={2}>Dashboard</Title>
      <StatisticsCard />
      <div className="pt-9 grid gap-[2.5%] grid-cols-[67.5%_30%]">
        <EarningsOverview />
        <ResourceRevenue />
      </div>
    </div>
  );
}
