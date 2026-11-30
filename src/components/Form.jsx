import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProduct } from "../api/products";

export default function Form() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  function handleSubmit(e) {
    e.preventDefault();

    const values = Object.fromEntries(new FormData(e.currentTarget));

    mutation.mutate({
      ...values,
      price: Number(values.price),
    });

    e.currentTarget.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-md space-y-4 rounded-md bg-white p-6 shadow-md"
    >
      <h2 className="text-2xl font-bold">Add a Product</h2>

      <input
        className="w-full rounded border p-2"
        name="title"
        placeholder="Product title"
        required
      />

      <input
        className="w-full rounded border p-2"
        name="price"
        type="number"
        min="0"
        step="0.01"
        placeholder="Price"
        required
      />

      <button
        type="submit"
        disabled={mutation.isPending}
        className="rounded bg-violet-600 px-5 py-2 text-white hover:bg-violet-700 disabled:opacity-50"
      >
        {mutation.isPending ? "Adding..." : "Add Product"}
      </button>

      {mutation.isError && (
        <p role="alert" className="text-red-600">
          {mutation.error?.message || "Unable to add product."}
        </p>
      )}

      {mutation.isSuccess && (
        <p role="status" className="text-green-700">
          Added "{mutation.data.title}" successfully!
        </p>
      )}
    </form>
  );
}
