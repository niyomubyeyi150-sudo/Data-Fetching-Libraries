import { useQuery } from "@tanstack/react-query";
import { fetchProduct } from "../api/products";

export const useProductsById = (id) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: ({ signal }) => fetchProduct(id, { signal }),
    enabled: Boolean(id),
  });
};
