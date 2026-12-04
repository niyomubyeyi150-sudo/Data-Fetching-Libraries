
import { useQuery } from "@tanstack/react-query";
import { fetchProductsByCategory } from "../api/product";

export function useProductsByCategory(category) {
  return useQuery({
    queryKey: ["products", "category", category],
    queryFn: ({ signal }) =>
      fetchProductsByCategory(category, { signal }),
    enabled: Boolean(category),
    staleTime: 30 * 1000,
  });
}
