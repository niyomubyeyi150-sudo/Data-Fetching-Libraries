
import { Store, ArrowUpRight } from "lucide-react";
import CatalogNav from "../components/CatalogNav";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-4 sm:px-8 lg:px-12">
          <a href="/" className="flex shrink-0 items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-ivory">
              <Store size={19} strokeWidth={1.7} />
            </span>

            <span>
              <span className="block font-display text-xl font-semibold tracking-tight">
                Maison Market
              </span>
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.24em] text-muted sm:block">
                Thoughtfully selected
              </span>
            </span>
          </a>

          <CatalogNav />
        </div>
      </header>

      <div className="min-h-[75vh]">{children}</div>

      <footer className="mt-16 border-t border-line bg-[#f2ede6]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="font-display text-lg text-espresso">
            Maison Market
          </p>
          <p>Considered finds. Everyday essentials.</p>
          <p>© {new Date().getFullYear()} Maison Market</p>
        </div>
      </footer>
    </div>
  );
}
