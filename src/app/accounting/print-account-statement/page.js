"use client";

import { useState } from "react";
import { Typography, Button } from "antd";

import { PrintIcon } from "@/assets/icons/actions";

import SearchAccountModal from "@/modals/accounts/SearchAccount";

const { Title } = Typography;

const items = [
  {
    id: 1,
    label: "Print Account Statement",
    description:
      "The “Print Account Statement” is related to the Account details like the Customer Name, Customer Name Arabic and Account Code.",
  },
];

function Card({ item, onClick }) {
  return (
    <div className="shadow-lg bg-white p-5 rounded-lg">
      <div className="text-xl font-medium">{item.label}</div>
      <div className="text-sm pt-2">{item.description}</div>
      <div className="pt-4">
        <div className="flex justify-end pt-2">
          <Button type="primary" onClick={onClick}>
            <PrintIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const [isModelOpen, setIsModelOpen] = useState(false);

  return (
    <div>
      <Title level={2}>Account Statement</Title>

      <div className="grid grid-cols-4 gap-6 flex-wrap pt-2">
        {items.map((item) => (
          <Card
            item={item}
            key={item.id}
            onClick={() => setIsModelOpen(true)}
          />
        ))}
      </div>

      <SearchAccountModal
        open={isModelOpen}
        onClose={() => setIsModelOpen(false)}
      />
    </div>
  );
}
