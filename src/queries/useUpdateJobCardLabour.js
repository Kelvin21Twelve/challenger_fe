import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { jobCardUpdateLabourEndpoint } from "./endpoints";

export function useUpdateJobCardLabour(id) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["add-job-card-labour", id],
    mutationFn: async (payload) => {
      const form = new FormData();
      Object.keys(payload).forEach((key) => {
        form.set(key, payload[key]);
      });

      const response = await axios.put(
        jobCardUpdateLabourEndpoint.replace(":id", id),
        form,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      return response?.data;
    },
    onSuccess: ({ success, data }, payload) => {
      if (success) {
        const { job_id } = payload;

        queryClient.setQueryData(
          ["get-job-card-labours-invoices", job_id],
          (oldData) => ({
            data: (oldData?.data || []).map((item) =>
              item.id === id ? data : item,
            ),
          }),
        );
      }
    },
  });
}
