
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";

export function useProducts({ limit = 12, skip = 0 } = {}) {
  return useQuery({
    queryKey: ["products", { limit, skip }],

    queryFn: ({ signal }) =>
      fetchProducts({ limit, skip, signal }),
  });
}
