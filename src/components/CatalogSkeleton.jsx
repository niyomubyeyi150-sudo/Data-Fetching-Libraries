import { Skeleton } from "boneyard-js/react";
import CatalogNav from "./CatalogNav";

// Boneyard tuples use percentages for x and width, pixels for y, height and radius.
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

export default function CatalogSkeleton({ layout, title }) {
  const shape = shapes[layout];
  const placeholder = (
    <Skeleton name={shape.name} initialBones={shape} loading color="#d1d5db" />
  );
  const products = layout === "products";

  return (
    <div
      className={
        layout === "details"
          ? "mx-auto w-full max-w-4xl p-4"
          : "w-full max-w-6xl"
      }
    >
      <p role="status" className="sr-only">
        {title}
      </p>
      {products && <CatalogNav />}
      {layout === "details" ? (
        placeholder
      ) : (
        <ul
          aria-hidden="true"
          className={
            products
              ? "mt-4 grid grid-cols-4 gap-4"
              : "mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          }
        >
          {Array.from({ length: 12 }, (_, index) => (
            <li key={index} className="rounded-md bg-gray-100 p-4 shadow-md">
              {placeholder}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
