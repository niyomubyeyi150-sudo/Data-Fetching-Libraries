
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { createProduct } from "../api/product";
import {
  ArrowUpRight,
  CheckCircle2,
  ImagePlus,
  LoaderCircle,
  Plus,
} from "lucide-react";

const categories = [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  "motorcycle",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "tops",
  "vehicle",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches",
];

const initialValues = {
  title: "",
  category: "beauty",
  brand: "",
  price: "",
  discountPercentage: "0",
  stock: "10",
  thumbnail: "",
  description: "",
};

function Field({ label, name, required, hint, children }) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-xs font-semibold tracking-wide text-espresso"
      >
        {label}
        {required && <span className="ml-1 text-terracotta">*</span>}
      </label>

      {children}

      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-espresso outline-none transition placeholder:text-[#b3a89d] focus:border-terracotta focus:ring-2 focus:ring-terracotta/10";

export default function Form() {
  const queryClient = useQueryClient();
  const [values, setValues] = useState(initialValues);

  // React Query mutation for adding a product.
  const mutation = useMutation({
    mutationFn: createProduct,

    onSuccess: (createdProduct) => {
      // 1. Add the created product to its individual details cache.
      queryClient.setQueryData(
        ["products", "detail", String(createdProduct.id)],
        createdProduct
      );

      // 2. Find cached product lists and matching category lists.
      const cachedQueries = queryClient.getQueryCache().findAll({
        predicate: (query) => {
          const key = query.queryKey;

          const isProductList =
            key[0] === "products" &&
            key.length === 2 &&
            typeof key[1] === "object" &&
            key[1] !== null &&
            "limit" in key[1];

          const isCategoryList =
            key[0] === "products" &&
            key[1] === "category" &&
            key[2] === createdProduct.category;

          return isProductList || isCategoryList;
        },
      });

      // 3. Update each matching cache using setQueryData.
      cachedQueries.forEach(({ queryKey }) => {
        queryClient.setQueryData(queryKey, (oldData) => {
          if (!oldData?.products) return oldData;

          // Avoid adding the same product twice.
          const alreadyExists = oldData.products.some(
            (product) => product.id === createdProduct.id
          );

          if (alreadyExists) return oldData;

          return {
            ...oldData,
            products: [createdProduct, ...oldData.products],
            total: (oldData.total || oldData.products.length) + 1,
          };
        });
      });
    },
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    if (mutation.isError) {
      mutation.reset();
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    mutation.mutate({
      title: values.title.trim(),
      category: values.category,
      brand: values.brand.trim(),
      price: Number(values.price),
      discountPercentage: Number(values.discountPercentage),
      stock: Number(values.stock),
      thumbnail: values.thumbnail.trim(),
      description: values.description.trim(),
    });
  }

  function resetForm() {
    setValues(initialValues);
    mutation.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Product name" name="title" required>
          <input
            id="title"
            name="title"
            value={values.title}
            onChange={handleChange}
            placeholder="e.g. Ceramic table lamp"
            className={inputClass}
            maxLength={100}
            required
          />
        </Field>

        <Field label="Category" name="category" required>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={handleChange}
            className={inputClass}
            required
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category.replaceAll("-", " ")}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Brand" name="brand">
          <input
            id="brand"
            name="brand"
            value={values.brand}
            onChange={handleChange}
            placeholder="Enter brand name"
            className={inputClass}
            maxLength={60}
          />
        </Field>

        <Field label="Price (USD)" name="price" required>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted">
              $
            </span>

            <input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              value={values.price}
              onChange={handleChange}
              placeholder="0.00"
              className={`${inputClass} pl-8`}
              required
            />
          </div>
        </Field>

        <Field label="Discount (%)" name="discountPercentage">
          <input
            id="discountPercentage"
            name="discountPercentage"
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={values.discountPercentage}
            onChange={handleChange}
            className={inputClass}
          />
        </Field>

        <Field label="Available stock" name="stock" required>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            value={values.stock}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </Field>
      </div>

      <Field
        label="Product image URL"
        name="thumbnail"
        hint="Paste a direct image URL to display a product photo."
      >
        <div className="relative">
          <ImagePlus
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />

          <input
            id="thumbnail"
            name="thumbnail"
            type="url"
            value={values.thumbnail}
            onChange={handleChange}
            placeholder="https://example.com/product-image.jpg"
            className={`${inputClass} pl-11`}
          />
        </div>
      </Field>

      {values.thumbnail && (
        <div className="flex items-center gap-4 rounded-xl border border-line bg-[#f8f5f0] p-3">
          <img
            src={values.thumbnail}
            alt="Product preview"
            className="h-20 w-20 rounded-lg bg-white object-contain"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />

          <div>
            <p className="text-sm font-semibold text-espresso">
              Image preview
            </p>

            <p className="mt-1 text-xs text-muted">
              This is how your product image may appear.
            </p>
          </div>
        </div>
      )}

      <Field label="Product description" name="description" required>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
          placeholder="Describe the product, its features, and what makes it special..."
          rows={5}
          maxLength={2000}
          className={`${inputClass} resize-y`}
          required
        />

        <p className="text-right text-xs text-muted">
          {values.description.length}/2000 characters
        </p>
      </Field>

      {mutation.isError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <p className="font-semibold">
            Product could not be added
          </p>

          <p className="mt-1">
            {mutation.error?.message ||
              "Something went wrong. Please try again."}
          </p>
        </div>
      )}

      {mutation.isSuccess && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#c9ddc9] bg-[#f0f7ee] p-4"
        >
          <CheckCircle2
            size={20}
            className="mt-0.5 shrink-0 text-[#477447]"
          />

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#365e36]">
              Product added successfully
            </p>

            <p className="mt-1 text-sm text-[#557655]">
              "{mutation.data.title}" was accepted by the product API.
            </p>

            <p className="mt-1 text-xs text-[#6b826b]">
              DummyJSON simulates product creation; it does not permanently
              save products on its server. The new product has been added
              to your current React Query cache.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={resetForm}
          className="rounded-full px-5 py-3 text-sm font-semibold text-muted transition hover:bg-cream hover:text-espresso"
        >
          Clear form
        </button>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              Adding product...
            </>
          ) : (
            <>
              <Plus size={17} />
              Add product
              <ArrowUpRight size={15} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
