"use client";

import { Typography } from "antd";

import { useGetJobCount } from "@/queries";

import { StatisticsCard } from "./components/StatisticsCard";
import { ResourceRevenue } from "./components/ResourceRevenue";
import { EarningsOverview } from "./components/EarningsOverview";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useGetJobCount();

  return (
    <div>
      <Title level={2}>Dashboard</Title>
      <StatisticsCard data={data} isLoading={isLoading} />
      <div className="pt-9 grid gap-[2.5%] grid-cols-[67.5%_30%]">
        <EarningsOverview />
        <ResourceRevenue data={data} />
      </div>
    </div>
  );
}
