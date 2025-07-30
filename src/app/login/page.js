"use client";

import axios from "axios";
import Swal from "sweetalert2";
import Image from "next/image";
import { useEffect } from "react";
import { Input, Checkbox, Form, Button } from "antd";

import { redirect } from "next/navigation";

import { useGetLogo, useLoginMutation } from "@/queries";

const { Item, useForm } = Form;

export default function Page() {
  const [form] = useForm();

  const { data: logoUrl } = useGetLogo();
  const { mutate, data, isSuccess, isPending, isError } = useLoginMutation();

  const isLoading = isPending && !isSuccess && !isError;

  const handleSubmit = async (values) => mutate(values);

  useEffect(() => {
    if (data) {
      const { success, msg } = data || {};

      if (!success)
        Swal.fire({
          title: "Error",
          icon: "error",
          text: msg,
        });
      else {
        const {
          token,
          user_id,
          base_url,
          ip_address,
          remember_me,
          permission_slug,
        } = data?.success || {};

        axios.defaults.baseURL = base_url;
        axios.defaults.headers.common["Authorization"] = "Bearer " + token;

        localStorage.setItem("token", token);
        localStorage.setItem("user_id", user_id);
        localStorage.setItem("base_url", base_url);
        localStorage.setItem("ip_address", ip_address);
        localStorage.setItem("remember_me", remember_me);
        localStorage.setItem("permission_slug", permission_slug);

        redirect("/dashboard");
      }
    }
  }, [data]);

  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center bg-[#3598dc] p-5">
      <div className="bg-white rounded shadow p-8 w-full sm:w-[350px]">
        <div>
          {logoUrl && (
            <Image
              alt="logo"
              width={500}
              height={500}
              src={logoUrl}
              className="mx-auto"
              style={{ width: 174 }}
            />
          )}
        </div>
        <div className="text-3xl font-medium text-[#7a7a7a] text-center mt-7 mb-6">
          Sign In
        </div>
        <div>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Item
              rules={[{ required: true, message: "Enter email" }]}
              name="email"
            >
              <Input placeholder="Email" name="email" size="large" />
            </Item>
            <Item
              rules={[{ required: true, message: "Enter password" }]}
              name="password"
            >
              <Input
                placeholder="Password"
                name="password"
                type="password"
                size="large"
              />
            </Item>

            <Item name="rememberMe" noStyle>
              <Checkbox
                onChange={(e) =>
                  form.setFieldValue(
                    "remember_me",
                    e.target.checked ? "1" : "0",
                  )
                }
                className="font-semibold"
              >
                Remember me?
              </Checkbox>
            </Item>

            <Button
              block
              htmlType="submit"
              disabled={isLoading}
              className="!bg-[#3598dc] !text-white !font-bold mt-2"
            >
              {isLoading ? "Signing In" : "Sign In"}
            </Button>
          </Form>
        </div>
        <div className="text-center text-sm font-medium mt-3 pb-5">
          Version 4.7: April-2025
        </div>
      </div>
    </div>
  );
}
