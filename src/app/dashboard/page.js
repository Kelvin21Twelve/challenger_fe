"use client";

import { Typography } from "antd";
import { redirect } from "next/navigation";
import { useContext, useEffect } from "react";

import { UserContext } from "@/contexts/UserContext";

import { useGetJobCount } from "@/queries";

import { StatisticsCard } from "./components/StatisticsCard";
import { ResourceRevenue } from "./components/ResourceRevenue";
import { EarningsOverview } from "./components/EarningsOverview";

const { Title } = Typography;

export default function Page() {
  const { permissions } = useContext(UserContext);
  const { data, isLoading } = useGetJobCount();

  useEffect(() => {
    if (!permissions.includes("dash-view")) redirect("/jobs");
  }, [permissions]);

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
