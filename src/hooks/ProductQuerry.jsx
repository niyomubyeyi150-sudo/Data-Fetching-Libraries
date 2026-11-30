import { useInfiniteQuery } from "@tanstack/react-query";

import { fetchProducts } from "../api/product";
import LoadingPage from "../pages/LoadingPage";
import ProductsPage from "../components/ProductsPage";
import ErrorPage from "../pages/ErrorPage";

const PAGE_SIZE = 12;

export const ProductQuerry = () => {
  const {
    data,
    isPending,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["products", "load-more"],

    // Fetch one batch of products.
    queryFn: ({ pageParam, signal }) =>
      fetchProducts({
        limit: PAGE_SIZE,
        skip: pageParam,
        signal,
      }),

    // The first batch starts at product 0.
    initialPageParam: 0,

    // Calculate where the next batch should start.
    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;

      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });

  if (isPending) {
    return (
      <LoadingPage layout="products" title="Loading Products">
        Please wait while we are loading the products.
      </LoadingPage>
    );
  }

  if (isError) {
    return <ErrorPage error={error} refetch={refetch} />;
  }

  // Combine products from every successfully loaded page.
  const products = data.pages.flatMap((page) => page.products);

  // The total number of products comes from the first response.
  const total = data.pages[0].total;

  return (
    <section className="w-full">
      <ProductsPage products={products} />

      {/* Products loading information */}
      <div className="mt-10 mb-12 flex flex-col items-center gap-4">
        <p className="text-sm text-gray-500" aria-live="polite">
          Showing{" "}
          <span className="font-semibold text-gray-900">{products.length}</span>{" "}
          of <span className="font-semibold text-gray-900">{total}</span>{" "}
          products
        </p>

        {/* Load More button */}
        {hasNextPage ? (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="
              min-w-44 rounded-full
              bg-gray-900 px-8 py-3
              text-sm font-semibold text-white
              transition-all duration-200
              hover:bg-gray-700 hover:shadow-lg
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {isFetchingNextPage ? "Loading..." : "Load More"}
          </button>
        ) : (
          <p className="text-sm text-gray-500">
            You've seen all {total} products.
          </p>
        )}
      </div>
    </section>
  );
};
