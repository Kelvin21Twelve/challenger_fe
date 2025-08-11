import axios from "axios";
import { useQuery } from "@tanstack/react-query";

import { getMeDetailsEndpoint } from "./endpoints";

export function useMe() {
  return useQuery({
    queryKey: ["me-details"],
    queryFn: async () => {
      const response = await axios.post(getMeDetailsEndpoint);
      return response?.data;
    },
  });
}
