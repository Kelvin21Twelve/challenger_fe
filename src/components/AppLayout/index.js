"use client";

import axios from "axios";
import Swal from "sweetalert2";
import { useEffect } from "react";
import { usePathname, redirect } from "next/navigation";

import ModelContextProvider from "@/contexts/ModelContexts";

import CommonModalWrapper from "../CommonModalWrapper";

import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { OfflineBar } from "./OfflineBar";

export default function AppLayout({ children }) {
  const pathName = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token && pathName !== "/login") redirect("/login");
  }, [pathName]);

  useEffect(() => {
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        const { response, message } = error || {};

        if (!response) {
          Swal.fire({ text: message });
          return Promise.reject(error);
        }

        const { status } = response || {};

        if (status === 401) {
          Swal.fire({
            text: "Your session is expired! Please login again to continue!",
          });
          localStorage.clear();
          setTimeout(() => redirect("/login"), 500);
        }

        return Promise.reject(error);
      },
    );
  }, []);

  if (pathName === "/login") return children;

  if (typeof window !== "undefined") {
    axios.defaults.baseURL =
      localStorage.getItem("base_url") || process.env.NEXT_PUBLIC_API_URL || "";
    axios.defaults.headers.common["Authorization"] =
      "Bearer " + localStorage.getItem("token");
  }

  return (
    <ModelContextProvider>
      <div className="min-h-screen flex flex-col border-[#dfdfdf]">
        <OfflineBar />
        <Header />
        <div className="flex grow">
          <Sidebar />
          <div
            className="grow py-6 px-12"
            style={{ width: "calc(100% - 229px)" }}
          >
            {children}
          </div>
        </div>
      </div>
      <CommonModalWrapper />
    </ModelContextProvider>
  );
}
