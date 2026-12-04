
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Star,
} from "lucide-react";

export default function PageDetails({ product }) {
  const images = product.images?.length
    ? product.images
    : [product.thumbnail];

  const [activeImage, setActiveImage] = useState("");

  const currentImage = images.includes(activeImage)
    ? activeImage
    : images[0];

  const discountPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <main className="h-[calc(100vh-73px)] w-full overflow-hidden bg-ivory">
      <div className="mx-auto flex h-full w-full flex-col px-4 py-3 sm:px-7 lg:px-10">

        <Link
          to="/"
          className="mb-3 flex shrink-0 items-center gap-2 text-sm font-semibold text-muted hover:text-terracotta"
        >
          <ArrowLeft size={16} />
          Back to collection
        </Link>

        <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">

          {/* LEFT: Product image */}
          <section className="flex min-h-0 flex-col">
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-[#eee7dd] p-4">
              {product.discountPercentage > 0 && (
                <span className="absolute left-4 top-4 z-10 rounded-full bg-terracotta px-3 py-1.5 text-xs font-bold text-white">
                  {Math.round(product.discountPercentage)}% OFF
                </span>
              )}

              <img
                src={currentImage}
                alt={product.title}
                className="h-full w-full object-contain"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-2 flex h-14 shrink-0 gap-2 overflow-hidden">
                {images.slice(0, 5).map((image, index) => (
                  <button
                    key={image}
                    onClick={() => setActiveImage(image)}
                    className={`h-14 w-14 shrink-0 rounded-lg border-2 bg-[#eee7dd] p-1 ${
                      currentImage === image
                        ? "border-terracotta"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Product view ${index + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* RIGHT: All product details */}
          <section className="flex min-h-0 flex-col justify-center overflow-hidden py-1">

            <div className="mb-2 flex items-center gap-3">
              <span className="rounded-full bg-[#eee5db] px-3 py-1 text-xs font-bold uppercase tracking-wider text-terracotta">
                {product.category}
              </span>

              {product.brand && (
                <span className="text-sm text-muted">
                  {product.brand}
                </span>
              )}
            </div>

            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Maison Market Selection
            </p>

            <h1 className="font-display text-3xl font-semibold leading-tight text-espresso xl:text-4xl">
              {product.title}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5 font-semibold text-espresso">
                <Star size={17} fill="#c28a4a" className="text-[#c28a4a]" />
                {product.rating}
              </span>

              <span className="text-muted">Customer rating</span>

              <span
                className={`font-semibold ${
                  product.stock > 0 ? "text-[#718064]" : "text-terracotta"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} in stock`
                  : "Out of stock"}
              </span>
            </div>

            <div className="my-4 border-y border-line py-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-3xl font-semibold text-espresso xl:text-4xl">
                  ${discountPrice.toFixed(2)}
                </span>

                {product.discountPercentage > 0 && (
                  <>
                    <span className="text-base text-muted line-through">
                      ${product.price.toFixed(2)}
                    </span>

                    <span className="rounded-md bg-[#f1e1d8] px-2 py-1 text-xs font-bold text-terracotta">
                      Save {product.discountPercentage.toFixed(0)}%
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="mb-4">
              <h2 className="mb-1 font-display text-xl font-semibold text-espresso">
                About this piece
              </h2>

              <p className="line-clamp-3 text-sm leading-6 text-muted">
                {product.description}
              </p>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#f0eae1] p-3">
                <Truck size={19} className="mb-2 text-terracotta" />
                <h3 className="text-sm font-semibold text-espresso">
                  Delivery
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Details available at checkout
                </p>
              </div>

              <div className="rounded-xl bg-[#f0eae1] p-3">
                <ShieldCheck size={19} className="mb-2 text-terracotta" />
                <h3 className="text-sm font-semibold text-espresso">
                  Quality selection
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Product specifications included
                </p>
              </div>
            </div>

            <button
              disabled={product.stock <= 0}
              className="flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-white transition hover:bg-terracotta disabled:cursor-not-allowed disabled:opacity-50"
            >
              Explore this product
              <ArrowUpRight size={17} />
            </button>

            <p className="mt-3 text-center text-xs text-muted">
              Thoughtfully selected for everyday living
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
