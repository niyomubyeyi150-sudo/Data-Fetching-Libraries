
import { RefreshCw } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import ProductsPage from "../components/ProductsPage";
import LoadingPage from "./LoadingPage";
import ErrorPage from "./ErrorPage";

export default function HomePage() {
  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useProducts({ limit: 12, skip: 0 });

  if (isPending) {
    return (
      <LoadingPage layout="products" title="Preparing your collection">
        Please wait while we discover the products for you.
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
          className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-medium text-muted shadow-sm"
        >
          <RefreshCw size={14} className="animate-spin text-terracotta" />
          Refreshing collection...
        </div>
      )}

      <ProductsPage products={data.products} />
    </section>
  );
}
