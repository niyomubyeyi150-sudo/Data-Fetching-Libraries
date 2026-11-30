import { useState } from "react";
// import CatalogNav from "../components/CatalogNav";
import { useFetchCategories } from "../hooks/userFetchCategories";
import LoadingPage from "./LoadingPage";

function displayName(slug) {
  return slug
    .replaceAll("-", " ")
    .replace(/\b(mens|womens)\b/g, (word) =>
      word === "mens" ? "men’s" : "women’s",
    );
}

export default function PageCategories() {
  const [query, setQuery] = useState("");
  const { status, data, error } = useFetchCategories();
  const search = query
    .trim()
    .toLowerCase()
    .replace(/[-'’]/g, " ")
    .replace(/\s+/g, "");
  const categories = (Array.isArray(data) ? data : [])
    .map(displayName)
    .filter((name) => name.toLowerCase().replace(/[\s’]/g, "").includes(search))
    .sort((a, b) => a.localeCompare(b));

  return (
    <main className="min-h-screen p-4">
      <section className="mx-auto w-full max-w-7xl">
        {/* <CatalogNav /> */}
        <h1 className="sr-only">Categories</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            type="search"
            aria-label="Search categories"
            placeholder="Search categories"
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 focus:outline-green-600 sm:max-w-sm"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <span role="status" className="text-sm text-gray-600">
            {status === "success" &&
              `${categories.length} ${categories.length === 1 ? "category" : "categories"}`}
          </span>
        </div>
        {status === "loading" && (
          <LoadingPage layout="categories" title="Loading categories…" />
        )}
        {status === "error" && (
          <p role="alert" className="mt-4">
            Couldn’t load categories. {error?.message}
          </p>
        )}
        {status === "success" &&
          (categories.length ? (
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((name) => (
                <li
                  key={name}
                  className="rounded-md bg-gray-100 p-4 text-lg font-bold capitalize shadow-md"
                >
                  {name}
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4">
              <p>
                {query.trim()
                  ? "No matching categories."
                  : "No categories available."}
              </p>
              {query.trim() && (
                <button
                  className="underline hover:text-green-500"
                  onClick={() => setQuery("")}
                >
                  Clear search
                </button>
              )}
            </div>
          ))}
      </section>
    </main>
  );
}
