
import { useQuery } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";
import { fetchProduct } from "../api/product";
import PageDetails from "../components/PageDetails";

export default function ProductQuerryId({ id }) {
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
    </section>
  );
}
