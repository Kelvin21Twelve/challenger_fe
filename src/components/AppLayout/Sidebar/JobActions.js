import { clsx } from "clsx";
import { Fragment } from "react";
import { Select, Button } from "antd";

import { SearchIcon } from "@/assets/icons";
import { PlusIcon, RefreshIcon, SwapIcon } from "@/assets/icons/actions";

const items = [
  {
    value: 0,
    label: "Working",
    color: "bg-[#69ed87]",
  },
  {
    label: "Delay",
    color: "bg-[#ff6766]",
  },
  {
    label: "Under Test",
    color: "bg-[#76baff]",
  },
  {
    label: "Delivery",
    color: "bg-[#ffffff]",
  },
  {
    label: "Cancel Req",
    color: "bg-[#ffdd1e]",
  },
  {
    label: "Print Req",
    color: "bg-[#ff85ff]",
  },
  {
    label: "On Change",
    color: "bg-[#b2ef1a]",
  },
  {
    label: "Paint",
    color: "bg-[#fca003]",
  },
  {
    label: "Paid/Wait",
    color: "bg-[#8082ff]",
  },
  {
    label: "Clean/Polish",
    color: "bg-[#0edecd]",
  },
  {
    label: "Pending",
    color: "bg-[#078ad5]",
  },
];

function Actions() {
  return (
    <Fragment>
      <div>
        <Select
          className="w-full"
          defaultValue="all"
          options={[
            {
              label: "All",
              value: "all",
            },
          ]}
        />
      </div>

      <div className="flex gap-2 justify-between flex-wrap pt-3">
        <Button type="primary" size="small" className="[&_svg]:w-5">
          <PlusIcon />
        </Button>
        <Button type="primary" size="small" className="[&_svg]:w-5">
          <SwapIcon />
        </Button>
        <Button type="primary" size="small" className="[&_svg]:w-5">
          <SearchIcon />
        </Button>
        <Button type="primary" size="small" className="[&_svg]:w-5">
          <RefreshIcon />
        </Button>
      </div>
    </Fragment>
  );
}

function StatisticsItem({ label, color, value = 0 }) {
  return (
    <div className="flex gap-2 items-center text-sm">
      <div
        className={clsx(
          "w-9 h-9 flex items-center justify-center font-semibold border",
          "border-[#dfdfdf]",
          color,
        )}
      >
        {value}
      </div>
      <div>{label}</div>
    </div>
  );
}

function Statistics() {
  return (
    <div className="flex flex-col gap-2.5">
      {items.map((item) => (
        <StatisticsItem key={item.label} {...item} />
      ))}
    </div>
  );
}

export default function JobActions() {
  return (
    <div className="px-6 flex flex-col gap-4 py-4">
      <Actions />
      <Statistics />
    </div>
  );
}
