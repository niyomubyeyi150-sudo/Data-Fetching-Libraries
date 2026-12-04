
import { useQuery } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";
import { fetchProduct, fetchProductsByCategory } from "../api/product";
import PageDetails from "../components/PageDetails";

export default function ProductQuerryId({ id }) {
  // First query: fetch the selected product
  const {
    data: product,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["products", "detail", id],
    queryFn: ({ signal }) => fetchProduct(id, { signal }),
    enabled: Boolean(id),
  });

  // Second query: fetch products from the same category
  // It only runs after the selected product has loaded.
  const {
    data: relatedData,
    isPending: relatedPending,
    isError: relatedError,
  } = useQuery({
    queryKey: ["products", "category", product?.category],
    queryFn: ({ signal }) =>
      fetchProductsByCategory(product.category, { signal }),
    enabled: Boolean(product?.category),
  });

  if (isPending) {
    return (
      <LoadingPage layout="details" title="Discovering product">
        Please wait while we prepare the product details.
      </LoadingPage>
    );
  }

  if (isError) {
    return <ErrorPage error={error} refresh={refetch} />;
  }

  // Remove the selected product from the related products.
  const relatedProducts =
    relatedData?.products?.filter(
      (item) => item.id !== product.id
    ) || [];

  return (
    <section className="w-full">
      {isFetching && (
        <div
          role="status"
          className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs text-muted"
        >
          <RefreshCw size={14} className="animate-spin text-terracotta" />
          Updating product...
        </div>
      )}

      <PageDetails product={product} />

      {/* Dependent query status */}
      <div className="mx-auto max-w-5xl px-6 py-3 text-xs text-muted">
        {relatedPending && "Finding more products in this category..."}

        {relatedError && "Could not load related products."}

        {!relatedPending && !relatedError && relatedProducts.length > 0 && (
          <p>
            More products available in the {product.category} category:
            {" "}
            {relatedProducts.length} products found.
          </p>
        )}
      </div>
    </section>
  );
}
