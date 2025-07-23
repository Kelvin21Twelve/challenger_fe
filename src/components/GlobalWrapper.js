"use client";

import axios from "axios";
import { ConfigProvider } from "antd";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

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
              fontSize: 16,
            },
            Modal: {
              fontSizeHeading5: 20,
            },
          },
        }}
      >
        <StyledComponentsRegistry>
          <QueryClientProvider client={queryClient}>
            <div>{children}</div>
          </QueryClientProvider>
        </StyledComponentsRegistry>
      </ConfigProvider>
    </AntdRegistry>
  );
}
