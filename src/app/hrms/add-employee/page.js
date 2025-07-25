"use client";

import { useMemo, useState } from "react";
import { Button, Typography, Form, Select, Input } from "antd";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSave } from "@fortawesome/free-regular-svg-icons";
import {
  faX,
  faPlus,
  faEdit,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";

import { useSyncDbQuery } from "@/queries";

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

function SearchForm({ employees, isLoading }) {
  return (
    <div className="pt-4">
      <Form layout="vertical">
        <div className="grid grid-cols-2 gap-8">
          <Item label="ID">
            <Select
              showSearch
              isLoading={isLoading}
              placeholder="Search ID"
              options={employees.map((item) => ({
                value: item.id,
                label: item.id,
              }))}
            />
          </Item>

          <Item label="Name">
            <Select
              showSearch
              isLoading={isLoading}
              placeholder="Search Name"
              options={employees.map((item) => ({
                value: item.id,
                label: item.name,
              }))}
            />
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

function EmployeeForm({
  jobTitles,
  visaTypes,
  nationality,
  jobTitleLoading,
  visaTypesLoading,
  nationalityLoading,
}) {
  return (
    <div className="grow">
      <Form layout="vertical">
        <div className="grid grid-cols-3 gap-x-8 gap-y-0">
          <Item label="ID" name="id">
            <Input />
          </Item>
          <Item label="Name" name="name">
            <Input />
          </Item>
          <Item label="Name in Arabic" name="name_in_arabic">
            <Input />
          </Item>
          <Item label="Civil ID" name="civil_id">
            <Input />
          </Item>
          <Item label="D.O.B." name="dob">
            <Input />
          </Item>
          <Item label="Job Title" name="job_title">
            <Select
              showSearch
              loading={jobTitleLoading}
              options={jobTitles.map((item) => ({
                value: item.id,
                label: item.job_title,
              }))}
            />
          </Item>
          <Item label="Join Date" name="join_date">
            <Input />
          </Item>
          <Item label="Nationality" name="nationality">
            <Select
              showSearch
              loading={nationalityLoading}
              options={nationality.map((item) => ({
                label: item.nationality,
                value: item.id,
              }))}
            />
          </Item>
          <Item label="Salary" name="salary">
            <Input />
          </Item>
          <Item label="Email" name="email">
            <Input />
          </Item>

          <Item label="Password">
            <Input />
          </Item>

          <Item label="Visa Type" name="visa_type">
            <Select
              showSearch
              options={visaTypes.map((item) => ({
                label: item.visa_type,
                value: item.id,
              }))}
              loading={visaTypesLoading}
            />
          </Item>

          <Item label="Visa Start" name="visa_start">
            <Input />
          </Item>
          <Item label="Visa End" name="visa_end">
            <Input />
          </Item>
          <Item label="Pass No" name="pass_no">
            <Input />
          </Item>
          <Item label="Pass Start" name="pass_start">
            <Input />
          </Item>
          <Item label="Pass End" name="pass_end">
            <Input />
          </Item>
        </div>
      </Form>
    </div>
  );
}

export default function Page() {
  const { data: visaTypes, isLoading: visaTypesLoading } =
    useSyncDbQuery("VisaType");

  const { data: nationality, isLoading: nationalityLoading } =
    useSyncDbQuery("Nationality");

  const { data: jobTitles, isLoading: jobTitleLoading } =
    useSyncDbQuery("JobTitle");

  const { data: userData, isLoading } = useSyncDbQuery("User");

  const [isVacationFormModalOpen, setIsVacationFormModalOpen] = useState(false);
  const [isAbsenceFormModalOpen, setIsAbsenceFormModalOpen] = useState(false);
  const [isWarningFormModalOpen, setIsWarningFormModalOpen] = useState(false);
  const [isExcuseFormModalOpen, setIsExcuseFormModalOpen] = useState(false);
  const [isDeductionFormOpen, setIsDeductionFormOpen] = useState(false);
  const [isAdditionFormOpen, setIsAdditionFormOpen] = useState(false);

  const employees = useMemo(
    () => userData?.data?.filter((item) => item.department == "7") || [],
    [userData],
  );

  return (
    <div>
      <div className="flex justify-between items-center">
        <Title level={2}>Employee Form</Title>
        <Actions />
      </div>

      <div className="border-b pb-3 border-[#e5e5e5]" />

      <SearchForm employees={employees} isLoading={isLoading} />

      <div className="border-b pb-2.5 border-[#e5e5e5]" />

      <div className="pt-6 flex gap-8">
        <EmployeeForm
          visaTypes={visaTypes?.data || []}
          jobTitles={jobTitles?.data || []}
          jobTitleLoading={jobTitleLoading}
          visaTypesLoading={visaTypesLoading}
          nationality={nationality?.data || []}
          nationalityLoading={nationalityLoading}
        />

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
