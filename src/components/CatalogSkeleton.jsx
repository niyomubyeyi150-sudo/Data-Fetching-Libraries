
import { Skeleton } from "boneyard-js/react";
import CatalogNav from "./CatalogNav";

const shapes = {
  products: {
    name: "product-card",
    width: 240,
    height: 332,
    bones: [
      [0, 0, 100, 192, 6],
      [0, 204, 72, 20, 4],
      [0, 234, 96, 12, 3],
      [0, 254, 84, 12, 3],
      [0, 278, 40, 16, 4],
      [0, 312, 44, 16, 4],
      [72, 312, 28, 16, 4],
    ],
  },
  categories: {
    name: "category-card",
    width: 240,
    height: 28,
    bones: [[0, 4, 60, 20, 4]],
  },
  details: {
    name: "product-details",
    width: 864,
    height: 650,
    bones: [
      [25, 0, 50, 32, 6],
      [0, 44, 100, 420, 6],
      [8, 478, 84, 16, 4],
      [0, 518, 18, 32, 6],
      [70, 526, 30, 18, 4],
      [0, 572, 12, 16, 4],
      [42, 572, 16, 16, 4],
      [78, 566, 22, 28, 6],
      [0, 610, 100, 40, 6],
    ],
  },
};

function BannerSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="relative mb-12 min-h-[350px] overflow-hidden rounded-[2rem] bg-[#eae0d4] px-6 py-12 sm:min-h-[390px] sm:px-12 sm:py-16 lg:min-h-[420px] lg:px-16"
    >
      <div className="relative z-10 max-w-2xl animate-pulse">
        <div className="mb-7 flex items-center gap-3">
          <div className="h-px w-8 bg-[#c9aa96]" />
          <div className="h-3 w-40 rounded-full bg-[#d8c6b5]" />
        </div>

        <div className="space-y-4">
          <div className="h-10 w-64 rounded-lg bg-[#d8c6b5] sm:h-12 sm:w-80 lg:h-14 lg:w-96" />
          <div className="h-10 w-52 rounded-lg bg-[#d8c6b5] sm:h-12 sm:w-64 lg:h-14 lg:w-72" />
        </div>

        <div className="mt-6 space-y-2">
          <div className="h-3 w-full max-w-md rounded-full bg-[#ddcbbb]" />
          <div className="h-3 w-4/5 max-w-sm rounded-full bg-[#ddcbbb]" />
        </div>

        <div className="mt-8 h-12 w-44 rounded-full bg-[#cbb5a3]" />
      </div>

      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/50 sm:right-10 sm:top-1/2 sm:h-96 sm:w-96 sm:-translate-y-1/2" />

      <div className="pointer-events-none absolute -right-4 top-8 h-52 w-52 rounded-full border border-white/50 sm:right-24 sm:top-1/2 sm:h-72 sm:w-72 sm:-translate-y-1/2" />

      <div className="pointer-events-none absolute bottom-8 right-8 hidden animate-pulse text-right sm:block">
        <div className="ml-auto h-12 w-24 rounded-lg bg-[#d8c6b5]" />
        <div className="ml-auto mt-2 h-2 w-28 rounded-full bg-[#ddcbbb]" />
      </div>
    </section>
  );
}

function ProductCardSkeleton() {
  return (
    <li className="animate-pulse">
      <div className="aspect-[4/4.5] rounded-2xl bg-[#eee8df]" />

      <div className="px-1 pt-4">
        <div className="flex justify-between">
          <div className="h-3 w-24 rounded-full bg-[#e5d8ca]" />
          <div className="h-3 w-10 rounded-full bg-[#e5d8ca]" />
        </div>

        <div className="mt-3 h-5 w-4/5 rounded-md bg-[#e5d8ca]" />
        <div className="mt-3 h-3 w-full rounded-full bg-[#eee5db]" />
        <div className="mt-2 h-3 w-3/4 rounded-full bg-[#eee5db]" />
        <div className="mt-4 h-4 w-20 rounded-md bg-[#e5d8ca]" />
      </div>
    </li>
  );
}

export default function CatalogSkeleton({ layout, title }) {
  const shape = shapes[layout];

  const placeholder = shape ? (
    <Skeleton
      name={shape.name}
      initialBones={shape}
      loading
      color="#e5d8ca"
    />
  ) : null;

  const products = layout === "products";

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-6 sm:px-8 sm:pt-8 lg:px-12">
      <p role="status" className="sr-only">
        {title || "Loading..."}
      </p>

     

      {products ? (
        <>
          <BannerSkeleton />

          <section>
            <div className="mb-7 flex items-end justify-between border-b border-line pb-5">
              <div>
                <div className="mb-3 h-3 w-36 animate-pulse rounded-full bg-[#e5d8ca]" />
                <div className="h-9 w-52 animate-pulse rounded-lg bg-[#e5d8ca]" />
              </div>

              <div className="h-4 w-28 animate-pulse rounded-full bg-[#e5d8ca]" />
            </div>

            <ul
              aria-hidden="true"
              className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {Array.from({ length: 12 }, (_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </ul>
          </section>
        </>
      ) : layout === "details" ? (
        placeholder
      ) : (
        <ul
          aria-hidden="true"
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {Array.from({ length: 12 }, (_, index) => (
            <li key={index} className="rounded-md bg-[#f0eae1] p-4">
              {placeholder}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
