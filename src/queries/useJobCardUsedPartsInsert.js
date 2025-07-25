import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { jobUsedPartsInsertEndpoint } from "./endpoints";

export function useJobCardUsedPartsInsert() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["job-card-used-parts-insert"],
    mutationFn: async (payload) => {
      const response = await axios.post(jobUsedPartsInsertEndpoint, payload);
      return response.data;
    },
    onSuccess: (response) => {
      if (!response.success) return;

      queryClient.setQueryData(
        ["sync-db", "CustomersUsedSpareParts"],
        (oldData) => ({
          data: [...(oldData?.data || []), response?.data],
        }),
      );
    },
  });
}
