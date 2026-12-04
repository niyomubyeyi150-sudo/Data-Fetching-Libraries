
import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../api/product";
import { useProductsByCategory } from "../hooks/useProductsByCategory";
import {
  ArrowUpRight,
  Search,
  Star,
  RefreshCw,
  Layers3,
} from "lucide-react";

function displayName(slug) {
  return slug
    .replaceAll("-", " ")
    .replace(/\b(mens|womens)\b/g, (word) =>
      word === "mens" ? "men's" : "women's",
    );
}

function ProductCard({ product }) {
  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block min-w-0"
    >
      <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden rounded-2xl bg-[#eee8df] p-5">
        {product.discountPercentage > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-terracotta px-3 py-1.5 text-[10px] font-bold uppercase text-white">
            Save {Math.round(product.discountPercentage)}%
          </span>
        )}

        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-espresso opacity-0 shadow-sm transition group-hover:opacity-100">
          <ArrowUpRight size={17} />
        </span>
      </div>

      <div className="px-1 pt-4">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[10px] font-bold uppercase tracking-wider text-terracotta">
            {displayName(product.category)}
          </p>

          <span className="flex shrink-0 items-center gap-1 text-xs text-muted">
            <Star size={12} className="fill-terracotta text-terracotta" />
            {product.rating}
          </span>
        </div>

        <h3 className="mt-2 truncate font-display text-xl text-espresso group-hover:text-terracotta-dark">
          {product.title}
        </h3>

        <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-muted">
          {product.description}
        </p>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-base font-bold text-espresso">
            ${discountedPrice.toFixed(2)}
          </span>

          {product.discountPercentage > 0 && (
            <span className="text-xs text-muted line-through">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/4.5] rounded-2xl bg-[#eee8df]" />
      <div className="mt-4 h-3 w-24 rounded bg-[#e5d8ca]" />
      <div className="mt-3 h-5 w-4/5 rounded bg-[#e5d8ca]" />
      <div className="mt-3 h-3 w-full rounded bg-[#eee5db]" />
      <div className="mt-2 h-3 w-3/4 rounded bg-[#eee5db]" />
    </div>
  );
}

export default function PageCategories() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const {
    data: categories = [],
    isPending: categoriesPending,
    isError: categoriesError,
    error: categoryError,
    refetch: refetchCategories,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: ({ signal }) => fetchCategories({ signal }),
    staleTime: 30 * 1000,
  });

  const {
    data: productData,
    isPending: productsPending,
    isError: productsError,
    error: productsErrorMessage,
    isFetching,
    refetch,
  } = useProductsByCategory(selectedCategory);

  const filteredCategories = categories.filter((category) =>
    displayName(category)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  const products = productData?.products || [];

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:px-12">

      {/* Page heading */}
      <section className="mb-10">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-terracotta">
          Discover something special
        </p>

        <h1 className="font-display text-4xl text-espresso sm:text-5xl">
          Shop by category
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
          Explore our carefully selected collections and find the pieces
          that suit your everyday lifestyle.
        </p>
      </section>

      {/* Category selection */}
      <section className="mb-12">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl text-espresso">
              Browse collections
            </h2>
            <p className="mt-1 text-sm text-muted">
              Choose a category to explore its products.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search categories..."
              className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-sm text-espresso outline-none transition focus:border-terracotta"
            />
          </div>
        </div>

        {categoriesPending && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                key={index}
                className="h-16 animate-pulse rounded-2xl bg-[#eee8df]"
              />
            ))}
          </div>
        )}

        {categoriesError && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
            <p className="text-sm text-red-700">
              {categoryError?.message || "Could not load categories."}
            </p>
            <button
              onClick={() => refetchCategories()}
              className="mt-3 text-sm font-semibold text-red-700 underline"
            >
              Try again
            </button>
          </div>
        )}

        {!categoriesPending && !categoriesError && (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {filteredCategories.map((category) => {
                const active = selectedCategory === category;

                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`flex min-h-16 items-center gap-3 rounded-2xl border px-4 py-4 text-left transition ${
                      active
                        ? "border-espresso bg-espresso text-white"
                        : "border-line bg-white text-espresso hover:border-terracotta hover:bg-[#f4ece3]"
                    }`}
                  >
                    <Layers3
                      size={18}
                      className={
                        active ? "text-[#e4b9a4]" : "text-terracotta"
                      }
                    />
                    <span className="text-sm font-semibold capitalize">
                      {displayName(category)}
                    </span>
                  </button>
                );
              })}
            </div>

            {filteredCategories.length === 0 && (
              <p className="rounded-2xl bg-white p-6 text-center text-sm text-muted">
                No matching categories found.
              </p>
            )}
          </>
        )}
      </section>

      {/* Selected category products */}
      {selectedCategory && (
        <section id="category-products" className="scroll-mt-24">
          <div className="mb-7 flex flex-col justify-between gap-3 border-b border-line pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-terracotta">
                Your selected collection
              </p>

              <h2 className="font-display text-3xl capitalize text-espresso sm:text-4xl">
                {displayName(selectedCategory)}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              {isFetching && (
                <RefreshCw
                  size={15}
                  className="animate-spin text-terracotta"
                />
              )}

              <span className="text-sm text-muted">
                {productData?.total ?? 0} products
              </span>
            </div>
          </div>

          {productsPending && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }, (_, index) => (
                <ProductSkeleton key={index} />
              ))}
            </div>
          )}

          {productsError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
              <p className="text-sm text-red-700">
                {productsErrorMessage?.message ||
                  "Could not load products for this category."}
              </p>

              <button
                onClick={() => refetch()}
                className="mt-3 text-sm font-semibold text-red-700 underline"
              >
                Try again
              </button>
            </div>
          )}

          {!productsPending && !productsError && (
            products.length > 0 ? (
              <div className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl bg-white p-10 text-center text-sm text-muted">
                No products found in this category.
              </p>
            )
          )}
        </section>
      )}

      {!selectedCategory && !categoriesPending && !categoriesError && (
        <div className="rounded-3xl bg-[#eee8df] px-6 py-12 text-center">
          <Layers3 size={30} className="mx-auto text-terracotta" />
          <h2 className="mt-4 font-display text-2xl text-espresso">
            Find your collection
          </h2>
          <p className="mt-2 text-sm text-muted">
            Select any category above to discover its products.
          </p>
        </div>
      )}
    </main>
  );
}
