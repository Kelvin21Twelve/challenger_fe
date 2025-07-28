import axios from "axios";
import { useQuery } from "@tanstack/react-query";

import { getCabDetailsEndpoint } from "./endpoints";

export function useGetCabDetails(cab_id) {
  return useQuery({
    queryKey: ["get-cab-details", cab_id],
    queryFn: async () => {
      const response = await axios.post(getCabDetailsEndpoint, {
        cab_id,
      });
      return response?.data;
    },
  });
}
