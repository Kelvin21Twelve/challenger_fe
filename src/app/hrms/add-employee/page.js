"use client";

import { useState } from "react";
import { Button, Typography, Form, Select, Input } from "antd";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSave } from "@fortawesome/free-regular-svg-icons";
import {
  faX,
  faPlus,
  faEdit,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

import AdditionFormModal from "@/modals/hrms/AdditionForm";
import DeductionFormModal from "@/modals/hrms/DeductionForm";
import VacationFormModal from "@/modals/hrms/VacationForm";
import AbsenceFormModal from "@/modals/hrms/AbsenceForm";
import WarningFormModal from "@/modals/hrms/WarningForm";
import ExcuseFormModal from "@/modals/hrms/ExcuseForm";

const { Title } = Typography;
const { Item } = Form;

function Actions() {
  return (
    <div className="flex items-center gap-0.5">
      <Button type="primary" className="!rounded-tr-none !rounded-br-none">
        <FontAwesomeIcon icon={faPlus} className="!h-4.5" />
      </Button>

      <Button type="primary" className="!rounded-none !bg-[#28a745]">
        <FontAwesomeIcon icon={faEdit} className="!h-4" />
      </Button>

      <Button type="primary" className="!rounded-none !bg-[#ffc107]">
        <FontAwesomeIcon icon={faSave} className="!h-4.5" />
      </Button>

      <Button type="primary" className="!rounded-none !bg-[#dc3545]">
        <FontAwesomeIcon icon={faTrash} />
      </Button>

      <Button
        type="primary"
        className="!rounded-tl-none !rounded-bl-none !bg-[#6c757d]"
      >
        <FontAwesomeIcon icon={faX} />
      </Button>
    </div>
  );
}

function SearchForm() {
  return (
    <div className="pt-4">
      <Form layout="vertical">
        <div className="grid grid-cols-2 gap-8">
          <Item label="ID">
            <Select placeholder="Search ID" showSearch options={[]} />
          </Item>

          <Item label="Name">
            <Select placeholder="Search Name" showSearch options={[]} />
          </Item>
        </div>
      </Form>
    </div>
  );
}

function Sidebar({
  onClickDeduction,
  onClickSalaryRel,
  onClickAddition,
  onClickVacation,
  onClickExcuses,
  onClickAbsence,
  onClickWarning,
}) {
  return (
    <div className="flex flex-col gap-1 w-48">
      <div className="border rounded h-28 mb-4 border-[#e5e5e5]" />

      <Button
        className="!bg-[#6c757d] !rounded-bl-none !rounded-br-none"
        onClick={onClickAddition}
        type="primary"
        block
      >
        Additions
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={onClickDeduction}
        type="primary"
        block
      >
        Deductions
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={onClickVacation}
        type="primary"
        block
      >
        Vacations
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={onClickExcuses}
        type="primary"
        block
      >
        Excuses
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={onClickAbsence}
        type="primary"
        block
      >
        Absences
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={onClickWarning}
        type="primary"
        block
      >
        Warnings
      </Button>

      <Button
        className="!bg-[#6c757d] !rounded-none"
        onClick={onClickSalaryRel}
        type="primary"
        block
      >
        Salary Rel
      </Button>
    </div>
  );
}

function EmployeeForm() {
  return (
    <div className="grow">
      <Form layout="vertical">
        <div className="grid grid-cols-3 gap-x-8 gap-y-0">
          <Item label="ID">
            <Input />
          </Item>
          <Item label="Name">
            <Input />
          </Item>
          <Item label="Name in Arabic">
            <Input />
          </Item>

          <Item label="Civil ID">
            <Input />
          </Item>
          <Item label="D.O.B.">
            <Input />
          </Item>
          <Item label="Job Title">
            <Select showSearch options={[]} />
          </Item>

          <Item label="Join Date">
            <Input />
          </Item>
          <Item label="Nationality">
            <Select showSearch options={[]} />
          </Item>
          <Item label="Salary">
            <Input />
          </Item>

          <Item label="Email">
            <Input />
          </Item>
          <Item label="Password">
            <Input />
          </Item>
          <Item label="Visa Type">
            <Select showSearch options={[]} />
          </Item>

          <Item label="Visa Start">
            <Input />
          </Item>
          <Item label="Visa End">
            <Input />
          </Item>
          <Item label="Pass No">
            <Input />
          </Item>

          <Item label="Pass Start">
            <Input />
          </Item>
          <Item label="Pass End">
            <Input />
          </Item>
        </div>
      </Form>
    </div>
  );
}

export default function Page() {
  const [isVacationFormModalOpen, setIsVacationFormModalOpen] = useState(false);
  const [isAbsenceFormModalOpen, setIsAbsenceFormModalOpen] = useState(false);
  const [isWarningFormModalOpen, setIsWarningFormModalOpen] = useState(false);
  const [isExcuseFormModalOpen, setIsExcuseFormModalOpen] = useState(false);
  const [isDeductionFormOpen, setIsDeductionFormOpen] = useState(false);
  const [isAdditionFormOpen, setIsAdditionFormOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Employee Form</Title>
        <Actions />
      </div>

      <div className="border-b pb-3 border-[#e5e5e5]" />

      <SearchForm />

      <div className="border-b pb-2.5 border-[#e5e5e5]" />

      <div className="pt-6 flex gap-8">
        <EmployeeForm />

        <Sidebar
          onClickAddition={() => setIsAdditionFormOpen(true)}
          onClickDeduction={() => setIsDeductionFormOpen(true)}
          onClickExcuses={() => setIsExcuseFormModalOpen(true)}
          onClickAbsence={() => setIsAbsenceFormModalOpen(true)}
          onClickWarning={() => setIsWarningFormModalOpen(true)}
          onClickVacation={() => setIsVacationFormModalOpen(true)}
        />

        <AdditionFormModal
          open={isAdditionFormOpen}
          onClose={() => setIsAdditionFormOpen(false)}
        />

        <DeductionFormModal
          open={isDeductionFormOpen}
          onClose={() => setIsDeductionFormOpen(false)}
        />

        <VacationFormModal
          open={isVacationFormModalOpen}
          onClose={() => setIsVacationFormModalOpen(false)}
        />

        <AbsenceFormModal
          open={isAbsenceFormModalOpen}
          onClose={() => setIsAbsenceFormModalOpen(false)}
        />

        <WarningFormModal
          open={isWarningFormModalOpen}
          onClose={() => setIsWarningFormModalOpen(false)}
        />

        <ExcuseFormModal
          open={isExcuseFormModalOpen}
          onClose={() => setIsExcuseFormModalOpen(false)}
        />
      </div>
    </div>
  );
}
