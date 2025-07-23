"use client";

import { useState } from "react";
import { Button, Select, Modal, Checkbox, ConfigProvider } from "antd";

import { permissions } from "@/utils";

export default function UpdatePermissionModal({ open, onClose }) {
  const [data, setData] = useState([]);

  const handlePermissionChange = (checked, value) => {
    setData((prevData) => {
      return checked
        ? [...prevData, value]
        : prevData.filter((item) => item !== value);
    });
  };

  return (
    <Modal
      title="Update Permission"
      width={{ lg: "60%" }}
      onCancel={onClose}
      open={open}
      footer={[
        <Button
          key="submit"
          type="primary"
          htmlType="button"
          onClick={() => form.submit()}
        >
          Submit
        </Button>,
        <Button key="search" type="primary" danger onClick={onClose}>
          Close
        </Button>,
      ]}
    >
      <div className="grid grid-cols-2">
        <div>
          <div className="font-semibold text-base pb-1">Role</div>
          <Select
            disabled
            showSearch
            option={[]}
            size="large"
            className="w-full"
            placeholder="Select Role"
          />
        </div>
      </div>

      <div className="font-semibold text-base pt-4 pb-1">Permissions</div>
      <ConfigProvider
        theme={{
          components: {
            Checkbox: {
              colorBorder: "#8f8f8f",
            },
          },
        }}
      >
        <table className="w-full [&_td]:border [&_th]:border [&_th]:p-2.5 [&_td]:p-2.5 [&_th]:border-[#ddd] [&_td]:border-[#ddd]">
          <thead>
            <tr className="text-left">
              <th>Module</th>
              <th className="w-28">Add</th>
              <th className="w-28">Edit</th>
              <th className="w-28">Delete</th>
              <th className="w-28">View</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map(({ label, actions, baseValue }) => {
              const isAdd = actions.includes("add");
              const isEdit = actions.includes("edit");
              const isView = actions.includes("view");
              const isDelete = actions.includes("delete");
              const isVisible = actions.includes("visible");

              return (
                <tr key={label} className="text-left odd:bg-[#f2f2f2]">
                  <td className="text-sm">{label}</td>
                  <td>
                    {isAdd ? (
                      <Checkbox
                        checked={data.includes(baseValue + "-add")}
                        onChange={(e) =>
                          handlePermissionChange(
                            e.target.checked,
                            baseValue + "-add",
                          )
                        }
                      />
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    {isEdit ? (
                      <Checkbox
                        checked={data.includes(baseValue + "-edit")}
                        onChange={(e) =>
                          handlePermissionChange(
                            e.target.checked,
                            baseValue + "-edit",
                          )
                        }
                      />
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    {isDelete ? (
                      <Checkbox
                        checked={data.includes(baseValue + "-delete")}
                        onChange={(e) =>
                          handlePermissionChange(
                            e.target.checked,
                            baseValue + "-delete",
                          )
                        }
                      />
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    {isView && (
                      <Checkbox
                        checked={data.includes(baseValue + "-view")}
                        onChange={(e) =>
                          handlePermissionChange(
                            e.target.checked,
                            baseValue + "-view",
                          )
                        }
                      />
                    )}

                    {isVisible && (
                      <Checkbox
                        checked={data.includes(baseValue + "-visible")}
                        onChange={(e) =>
                          handlePermissionChange(
                            e.target.checked,
                            baseValue + "-visible",
                          )
                        }
                      />
                    )}

                    {!isView && !isVisible && "-"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </ConfigProvider>
    </Modal>
  );
}
