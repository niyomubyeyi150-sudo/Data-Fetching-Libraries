import { Link } from "react-router-dom";

export default function ProductsPage({ products = [] }) {
  return (
    <main className="w-full px-4 py-8 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        {/* Shop heading */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Discover our collection
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Explore Products
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Find something you love from our latest collection.
          </p>
        </div>

        {/* Product grid */}
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => {
            const discountedPrice =
              product.price * (1 - product.discountPercentage / 100);

            return (
              <li
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Product image */}
                <Link
                  to={`/products/${product.id}`}
                  className="relative block overflow-hidden bg-gray-100"
                >
                  {product.discountPercentage > 0 && (
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
                      -{Math.round(product.discountPercentage)}%
                    </span>
                  )}

                  <img
                    src={product.thumbnail || product.images?.[0]}
                    alt={product.title}
                    loading="lazy"
                    className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                {/* Product information */}
                <div className="p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                    {product.category}
                  </p>

                  <Link
                    to={`/products/${product.id}`}
                    className="mt-2 block text-base font-semibold text-gray-900 transition-colors hover:text-gray-600"
                  >
                    {product.title}
                  </Link>

                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                    {product.description}
                  </p>

                  {/* Price and rating */}
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">
                        ${discountedPrice.toFixed(2)}
                      </span>

                      {product.discountPercentage > 0 && (
                        <span className="ml-2 text-sm text-gray-400 line-through">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </div>

                    <span className="text-sm text-gray-600">
                      ★ {product.rating}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
