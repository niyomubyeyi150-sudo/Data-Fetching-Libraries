
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";

export default function ProductsPage({ products = [] }) {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:px-12">
      {/* Hero section */}
      <section className="relative mb-12 overflow-hidden rounded-[2rem] bg-[#eae0d4] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-terracotta-dark">
            <span className="h-px w-8 bg-terracotta" />
            The Maison collection
          </p>

          <h1 className="font-display text-4xl leading-[1.12] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
            Find the pieces
            <br />
            <span className="italic text-terracotta-dark">
              worth keeping.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#786b60] sm:text-base">
            Discover thoughtfully selected essentials and everyday
            favourites, brought together in one considered collection.
          </p>

          <a
            href="#collection"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
          >
            Explore collection
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/50 sm:right-10 sm:top-1/2 sm:h-96 sm:w-96 sm:-translate-y-1/2" />
        <div className="pointer-events-none absolute -right-4 top-8 h-52 w-52 rounded-full border border-white/50 sm:right-24 sm:top-1/2 sm:h-72 sm:w-72 sm:-translate-y-1/2" />

        <div className="pointer-events-none absolute bottom-8 right-8 hidden text-right sm:block">
          <p className="font-display text-5xl italic text-terracotta/40">
            MM.
          </p>
          <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-terracotta-dark/60">
            Curated for living
          </p>
        </div>
      </section>

      {/* Collection heading */}
      <section id="collection" className="scroll-mt-28">
        <div className="mb-7 flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-terracotta">
              Explore and discover
            </p>
            <h2 className="font-display text-3xl tracking-tight text-espresso sm:text-4xl">
              The collection
            </h2>
          </div>

          <p className="text-sm text-muted">
            Showing{" "}
            <span className="font-semibold text-espresso">
              {products.length}
            </span>{" "}
            selected pieces
          </p>
        </div>

        {products.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-line bg-white/60 px-6 py-16 text-center">
            <p className="font-display text-2xl text-espresso">
              Nothing here just yet
            </p>
            <p className="mt-2 text-sm text-muted">
              Check back soon for new products.
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => {
              const discountedPrice =
                product.price * (1 - product.discountPercentage / 100);

              return (
                <li key={product.id} className="group min-w-0">
                  <Link
                    to={`/products/${product.id}`}
                    className="block"
                    aria-label={`View ${product.title}`}
                  >
                    {/* Image */}
                    <div className="relative flex aspect-[4/4.5] items-center justify-center overflow-hidden rounded-2xl bg-[#eee8df] p-5">
                      {product.discountPercentage > 0 && (
                        <span className="absolute left-4 top-4 z-10 rounded-full bg-terracotta px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Save {Math.round(product.discountPercentage)}%
                        </span>
                      )}

                      <img
                        src={product.thumbnail || product.images?.[0]}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      <span className="absolute bottom-4 right-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white text-espresso opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>

                    {/* Product details */}
                    <div className="px-1 pt-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                          {product.category?.replaceAll("-", " ")}
                        </p>

                        <span className="flex shrink-0 items-center gap-1 text-xs text-muted">
                          <Star
                            size={12}
                            className="fill-terracotta text-terracotta"
                          />
                          {product.rating}
                        </span>
                      </div>

                      <h3 className="mt-2 truncate font-display text-xl text-espresso transition-colors group-hover:text-terracotta-dark">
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
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
