"use client";

import { Modal } from "antd";
import { useState } from "react";

import Labours from "./Labours";
import ModalHeader from "./ModalHeader";
import UsedSpareParts from "./UsedSpareParts";
import ActionContainer from "./ActionContainer";
import SparePartsInvoice from "./SparePartsInvoice";
import JobCardInfoContainer from "./JobCardInfoContainer";

import CreateCarModal from "@/modals/cars/CreateCar";
import CreateEditLabour from "@/modals/settings/CreateEditLabour";
import CreateCustomerModal from "@/modals/customers/CreateCustomer";
import CreateUsedSparePartsModal from "@/modals/inventory/CreateUsedSpareParts";

export default function JobCardDetails({ open, onClose }) {
  const [isCreateCarModalOpen, setIsCreateCarModalOpen] = useState(false);
  const [isCreateCustomerModalOpen, setIsCreateCustomerModalOpen] =
    useState(false);
  const [isCreateLabourModalOpen, setIsCreateLabourModalOpen] = useState(false);
  const [isCreateUsedSparePartsOpen, setIsCreateUsedSparePartsOpen] =
    useState(false);

  return (
    <Modal
      title={
        <ModalHeader
          onClickCar={() => setIsCreateCarModalOpen(true)}
          onClickCustomer={() => setIsCreateCustomerModalOpen(true)}
        />
      }
      width={{ xl: "98%" }}
      onCancel={onClose}
      footer={null}
      open={open}
    >
      <div className="p-3">
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-8">
            <JobCardInfoContainer />
            <SparePartsInvoice />
            <Labours onClickAddNew={() => setIsCreateLabourModalOpen(true)} />
          </div>
          <div className="flex flex-col gap-8">
            <ActionContainer />
            <UsedSpareParts
              onClickAddNew={() => setIsCreateUsedSparePartsOpen(true)}
            />
          </div>
        </div>
      </div>

      <CreateCarModal
        isReadOnly
        open={isCreateCarModalOpen}
        onClose={() => setIsCreateCarModalOpen(false)}
      />

      <CreateCustomerModal
        isReadOnly
        open={isCreateCustomerModalOpen}
        onClose={() => setIsCreateCustomerModalOpen(false)}
      />

      <CreateEditLabour
        open={isCreateLabourModalOpen}
        onClose={() => setIsCreateLabourModalOpen(false)}
      />

      <CreateUsedSparePartsModal
        open={isCreateUsedSparePartsOpen}
        onClose={() => setIsCreateUsedSparePartsOpen(false)}
      />
    </Modal>
  );
}
