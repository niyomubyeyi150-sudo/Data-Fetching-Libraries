import { useQuery } from "@tanstack/react-query";
import { fetchProduct } from "../api/products";
import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";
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
    queryKey: ["product", id],
    queryFn: ({ signal }) => fetchProduct(id, { signal }),
    enabled: Boolean(id),
  });

  if (isPending) {
    return (
      <LoadingPage title="Loading Product">
        Please wait while we fetch this product.
      </LoadingPage>
    );
  }

  if (isError) {
    return <ErrorPage error={error} refetch={refetch} />;
  }

  return (
    <>
      {isFetching && <p>Refreshing product...</p>}
      <PageDetails product={product} />
    </>
  );
}
