"use client";

import axios from "axios";
import { ConfigProvider } from "antd";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import ModelContextProvider from "@/contexts/ModelContexts";

import CommonModalWrapper from "./CommonModalWrapper";
import StyledComponentsRegistry from "./StyledComponentsRegistry";

const queryClient = new QueryClient();

export default function GlobalWrapper({ children }) {
  axios.defaults.baseURL = process.env.NEXT_PUBLIC_API_URL;
  axios.defaults.headers.common["Content-Type"] = "application/json";

  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#267ff8",
          },
          components: {
            Table: {
              fontWeightStrong: 700,
            },
            Button: {
              fontSize: 14,
            },
            Modal: {
              fontSizeHeading5: 20,
            },
          },
        }}
      >
        <StyledComponentsRegistry>
          <QueryClientProvider client={queryClient}>
            <ModelContextProvider>
              <div>{children}</div>
              <CommonModalWrapper />
            </ModelContextProvider>
          </QueryClientProvider>
        </StyledComponentsRegistry>
      </ConfigProvider>
    </AntdRegistry>
  );
}
