"use client";

import { useState } from "react";
import { Typography } from "antd";

import { getColorByStatus } from "@/utils";
import { useGetJobsList } from "@/queries";

import SearchCabModal from "@/modals/jobs/SearchCab";
import TransferCabModal from "@/modals/jobs/TransferCab";
import CreateJobCardModal from "@/modals/jobs/CreateJobCard";
import JobCardDetailsModal from "@/modals/jobs/JobCardDetails";

const { Title } = Typography;

export default function Page() {
  const { data, isLoading } = useGetJobsList("all");
  const array = data?.data || [];

  const [selectedData, setSelectedData] = useState();

  return (
    <div>
      <Title level={2}>Manage Jobs</Title>
      <div className="grid grid-cols-6 gap-y-4 gap-x-10 pt-4">
        {isLoading &&
          Array.from({ length: 20 }).map((_, index) => (
            <div
              key={index + 1}
              className="h-50 animate-pulse bg-gray-200 rounded-lg"
            />
          ))}

        {array.map((data) => {
          const {
            id,
            phone,
            cab_no,
            agency,
            status,
            plate_no,
            view_type,
            cust_name,
          } = data;

          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedData(data)}
              style={{ backgroundColor: getColorByStatus(status) }}
              className="p-6 min-h-[210px] text-white flex flex-col cursor-pointer"
            >
              <div>
                <div className="rounded-full h-10 flex items-center justify-center w-14 border border-white mx-auto font-bold text-lg">
                  {cab_no}
                </div>
              </div>
              <div className="text-center pt-4 text-sm">
                <div>{cust_name}</div>
                <div>{phone}</div>
                <div>{view_type}</div>
                <div>{agency}</div>
                <div>PN {plate_no}</div>
              </div>
            </button>
          );
        })}
      </div>

      <SearchCabModal open={false} onClose={() => {}} />
      <TransferCabModal open={false} onClose={() => {}} />
      <CreateJobCardModal open={false} onClose={() => {}} />

      {!!selectedData && (
        <JobCardDetailsModal
          open
          data={selectedData}
          onClose={() => setSelectedData(null)}
        />
      )}
    </div>
  );
}
