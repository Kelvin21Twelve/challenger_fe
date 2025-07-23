"use client";

import { Button, Modal, Form, Input, Checkbox } from "antd";
import { useState } from "react";

const { useForm, Item } = Form;

export default function ViewEmailModal({ title, open, onClose }) {
  const [toggleEmail, setToggleEmail] = useState(false);

  const [form] = useForm();

  const handleFinish = () => {};

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      onCancel={handleClose}
      title={title}
      open={open}
      footer={[
        <Button key="search" type="primary" danger onClick={handleClose}>
          Close
        </Button>,
      ]}
    >
      <div>
        <div className="bg-white rounded shadow border border-[#dfe0e1] p-5 w-full">
          <div className="text-xl font-semibold">View the file</div>
          <hr />
          <Button type="primary" block>
            PDF
          </Button>
        </div>

        <div className="bg-white rounded shadow border border-[#dfe0e1] p-5 w-full mt-4">
          <div className="text-xl font-semibold">Email the file</div>
          <hr />
          <Form layout="vertical" onFinish={handleFinish}>
            <Item
              label="Mail Id"
              name="email"
              rules={[
                { required: true, message: "Please enter mail id" },
                {
                  type: "email",
                  message: "Please enter a valid email",
                },
              ]}
            >
              <Input
                size="large"
                disabled={!toggleEmail}
                placeholder="Receiver Email"
              />
              <div className="pt-1">
                <Checkbox onChange={(e) => setToggleEmail(e.target.checked)}>
                  Click here to send the file in email
                </Checkbox>
              </div>
            </Item>
            <Button
              block
              type="primary"
              htmlType="submit"
              disabled={!toggleEmail}
            >
              Send Email
            </Button>
          </Form>
        </div>
      </div>
    </Modal>
  );
}
