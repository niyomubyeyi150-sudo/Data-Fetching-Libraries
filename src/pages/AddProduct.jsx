
import { Link } from "react-router-dom";
import { ArrowLeft, PackagePlus, ShieldCheck } from "lucide-react";
import Form from "../components/Form";

export default function AddProduct() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-terracotta-dark"
      >
        <ArrowLeft size={16} />
        Back to collection
      </Link>

      <div className="mb-9">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-terracotta">
          Maison Market · Product management
        </p>

        <h1 className="font-display text-4xl tracking-tight text-espresso sm:text-5xl">
          Add something
          <br />
          <span className="italic text-terracotta-dark">worth discovering.</span>
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
          Bring a new find to the collection. Add the product details below
          and prepare it for your storefront.
        </p>
      </div>

      <section className="rounded-3xl border border-line bg-white p-5 shadow-[0_12px_40px_rgba(48,39,32,0.04)] sm:p-8 lg:p-10">
        <div className="mb-8 flex items-center gap-4 border-b border-line pb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3e7dd] text-terracotta-dark">
            <PackagePlus size={22} />
          </div>

          <div>
            <h2 className="font-display text-2xl text-espresso">
              Product information
            </h2>
            <p className="mt-1 text-xs text-muted">
              Fields marked with * are required.
            </p>
          </div>
        </div>

        <Form />
      </section>

      <div className="mt-6 flex items-center gap-2 text-xs text-muted">
        <ShieldCheck size={15} className="text-terracotta" />
        Your product details are submitted securely to the product API.
      </div>
    </main>
  );
}
