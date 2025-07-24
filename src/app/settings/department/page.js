"use client";

import { useContext, useState } from "react";
import { Button, Typography } from "antd";

import { TrashIcon, EditIcon } from "@/assets/icons/actions";

import UpdatePermissionModal from "@/modals/settings/UpdatePermission";
import CreateEditDepartment from "@/modals/settings/CreateEditDepartment";
import { DataTableContext } from "@/contexts/DataTableContext";

const { Title } = Typography;

const items = [
  {
    id: 1,
    label: "Accounting + HR",
    description: "Accounting HR",
  },
  {
    id: 1,
    label: "Admins",
    description:
      "Admin can control all the activities. Admin roles and responsibilities include providing support for all types of organizations and businesses and their staff members.",
  },
];

function Card({ item, onClickEdit, onClickDelete }) {
  return (
    <div className="shadow-lg bg-white p-3 rounded-md flex flex-col gap-2 border border-[#dfe0e1] w-[300px]">
      <div className="text-xl font-medium">{item.name}</div>
      <div className="text-sm grow">{item.description}</div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="primary" onClick={onClickEdit}>
          <EditIcon />
        </Button>
        <Button type="primary" danger onClick={onClickDelete}>
          <TrashIcon />
        </Button>
      </div>
    </div>
  );
}

export default function Page() {
  const [isCreateRoleOpen, setIsCreateRoleOpen] = useState(false);
  const [isUpdateRoleOpen, setIsUpdateRoleOpen] = useState(false);
  const { data, isLoading } = useContext(DataTableContext)?.department || {};

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Manage Permission</Title>
        <Button type="primary" onClick={() => setIsCreateRoleOpen(true)}>
          Create
        </Button>
      </div>

      <div className="flex gap-4 flex-wrap">
        {data.map((item) => (
          <Card
            key={item.id}
            item={item}
            onClickDelete={() => {}}
            onClickEdit={() => setIsUpdateRoleOpen(true)}
          />
        ))}
      </div>

      <CreateEditDepartment
        open={isCreateRoleOpen}
        onClose={() => setIsCreateRoleOpen(false)}
      />

      <UpdatePermissionModal
        open={isUpdateRoleOpen}
        onClose={() => setIsUpdateRoleOpen(false)}
      />
    </div>
  );
}
