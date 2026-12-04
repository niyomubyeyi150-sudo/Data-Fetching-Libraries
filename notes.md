# React Query Migration — Mini-Shop

## Project Overview

This project focuses on migrating the Mini-Shop application from manual data fetching using React hooks (`useEffect` and `useState`) to **TanStack React Query**.

The goal of this migration is to simplify server-state management, improve data fetching, introduce caching, handle dependent queries, and manage data mutations.

**API:** [DummyJSON](https://dummyjson.com/)

**Data Fetching Library:** TanStack React Query

**HTTP Client:** Axios

---

## Tasks Completed

### Task 1: Set Up React Query

- Installed and configured TanStack React Query.
- Created a `QueryClient` instance.
- Wrapped the application with `QueryClientProvider`.
- Added React Query Devtools to inspect queries and cached data.
- Configured default query options, including stale time and retry behavior.

### Task 2: Migrate the Products List

- Replaced manual data fetching with the `useQuery` hook.
- Created a reusable `useProducts` custom hook.
- Used query keys to identify and organize product queries.
- Used `isPending` to display loading skeletons.
- Used `isFetching` to display a refreshing indicator.
- Added error handling and a retry option.
- Passed the query's abort signal to Axios requests.

### Task 3: Product Details and Caching

- Implemented individual product fetching using `useQuery`.
- Created a query key for individual product details:

  `["products", "detail", id]`

- Used the product ID to identify each product query.
- Tested opening the same product more than once.
- Used React Query Devtools to inspect the product query and observe caching behavior.

### Task 4: Category Filtering and Caching

- Implemented category fetching using React Query.
- Created category-specific query keys.
- Included the selected category in the query key:

  `["products", "category", category]`

- Tested switching between different categories.
- Observed how React Query stores and reuses cached category data.

### Task 5: Dependent Queries

- Implemented a dependent query for related products.
- First, the application fetches the selected product.
- After the product is loaded, its category is used to fetch other products in the same category.
- Used the `enabled` option to prevent the related-products query from running before the product category is available.
- Displayed loading and error messages for related products.

### Task 6: Add Product Mutation

- Implemented product creation using `useMutation`.
- Added pending, error, and success feedback.
- Used `queryClient.setQueryData()` to update cached data after a successful mutation.
- Added the new product to its individual product-details cache.
- Updated existing cached product lists and matching category lists.
- Prevented duplicate products from being added to the cache.
- Tested adding a product and displaying it in the collection without reloading the page.

**Important:** DummyJSON simulates product creation but does not permanently save newly created products on its server. The new product appears because React Query updates the local cache. When the page is reloaded, the application fetches the original server data, so the newly added product disappears.

### Task 7: Fetching Code Comparison

Compared the non-empty lines of code in the `src/api/` and `src/hooks/` directories before and after migrating to React Query.

| Measurement | Lines of code |
|---|---:|
| Before React Query | 149 |
| After React Query | 269 |
| Difference | +120 |

**Observation:**

The implementation increased by 120 non-empty lines.

This is because the current implementation includes additional functionality such as category filtering, dependent queries, pagination, product mutations, and cache updates.

Although the code increased, React Query provides built-in tools for managing server state, caching, loading states, and mutations, making these operations easier to organize and maintain.

**Counting method:** Non-empty lines were counted, including comments, across the API and hooks directories in the original commit (`887ecaf`) and the current implementation.

---

## Main React Query Concepts Learned

| Concept | Purpose |
|---|---|
| `QueryClient` | Manages the query cache and server state. |
| `QueryClientProvider` | Makes React Query available throughout the application. |
| `useQuery` | Fetches and manages server data. |
| `queryKey` | Identifies and organizes cached queries. |
| `queryFn` | Defines the function responsible for fetching data. |
| `isPending` | Indicates that a query has no data yet and is loading. |
| `isFetching` | Indicates that a query function is currently running. |
| `enabled` | Controls when a query is allowed to run. |
| `useMutation` | Handles operations that create or change data. |
| `setQueryData` | Updates cached data directly. |
| React Query Devtools | Helps inspect queries, cache status, and fetching activity. |

---

## Project Structure

Important files involved in the migration:

```text
src/
├── api/
│   ├── client.js
│   └── product.js
├── hooks/
│   ├── useProducts.js
│   ├── useProductsByCategory.js
│   ├── ProductQuerry.jsx
│   ├── ProductQuerryId.jsx
│   ├── useProductsById.js
│   └── userFetchCategories.js
├── components/
│   └── Form.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── Details.jsx
│   ├── PageCategories.jsx
│   └── AddProduct.jsx
└── main.jsx
```

---

## Conclusion

Through this migration, I learned how TanStack React Query simplifies server-state management in React applications.

I practiced fetching products, managing loading and error states, caching responses, implementing dependent queries, filtering products by category, and updating cached data after mutations.

I also learned that React Query's cache is different from permanent database storage. Cached changes can update the user interface immediately, but they do not automatically persist on the server.

This project helped me understand how to organize data-fetching logic and manage server state more effectively in a React application.