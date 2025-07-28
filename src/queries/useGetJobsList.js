import axios from "axios";
import { useQuery } from "@tanstack/react-query";

import { jobListEndpoint } from "./endpoints";

export function useGetJobsList(status) {
  return useQuery({
    queryKey: ["get-job-list", status],
    queryFn: async () => {
      const response = await axios.get(
        jobListEndpoint.replace(":status", status),
      );
      return response?.data;
    },
  });
}
