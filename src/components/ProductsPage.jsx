import { Link } from "react-router-dom";

export default function ProductsPage({ products }) {
  const productList = products?.products || [];

  if (productList.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">No products available.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen p-4">
      <section className="mx-auto w-full max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold">Our Products</h1>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {productList.map((product) => {
            const discountedPrice = (
              product.price *
              (1 - product.discountPercentage / 100)
            ).toFixed(2);

            return (
              <li
                key={product.id}
                className="rounded-md bg-gray-100 p-4 shadow-md"
              >
                <img
                  src={product.thumbnail || product.images?.[0]}
                  alt={product.title}
                  className="mb-3 h-48 w-full rounded-md object-contain"
                />

                <Link
                  to={`/products/${product.id}`}
                  className="text-lg font-bold hover:text-violet-600"
                >
                  {product.title}
                </Link>

                <p className="mt-2 line-clamp-3 text-sm text-gray-600">
                  {product.description}
                </p>

                <p className="mt-2 text-sm text-gray-500">{product.category}</p>

                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 line-through">
                      ${product.price}
                    </p>
                    <p className="font-bold text-violet-600">
                      ${discountedPrice}
                    </p>
                  </div>

                  <span className="text-sm text-gray-500">
                    ★ {product.rating}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
