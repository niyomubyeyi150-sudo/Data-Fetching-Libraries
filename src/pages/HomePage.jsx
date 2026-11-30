import { useProducts } from "../hooks/useProducts";
import ProductsPage from "../components/ProductsPage";
import LoadingPage from "./LoadingPage";
import ErrorPage from "./ErrorPage";

export default function HomePage() {
  const {
    data: products,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useProducts();

  if (isPending) {
    return (
      <LoadingPage title="Loading Products">
        Please wait while we fetch the products.
      </LoadingPage>
    );
  }

  if (isError) {
    return <ErrorPage error={error} refetch={refetch} />;
  }

  return (
    <>
      {isFetching && (
        <p className="px-4 text-sm text-violet-600">Refreshing products...</p>
      )}

      <ProductsPage products={products} />
    </>
  );
}
