"use client";

import { Modal } from "antd";

import Labours from "./Labours";
import ModalHeader from "./ModalHeader";
import UsedSpareParts from "./UsedSpareParts";
import ActionContainer from "./ActionContainer";
import SparePartsInvoice from "./SparePartsInvoice";
import JobCardInfoContainer from "./JobCardInfoContainer";

export default function JobCardDetails({ open, onClose }) {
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
            <SparePartsInvoice />
            <Labours />
          </div>
          <div className="flex flex-col gap-8">
            <JobCardInfoContainer />
            <ActionContainer />
            <UsedSpareParts />
          </div>
        </div>
      </div>
    </Modal>
  );
}
