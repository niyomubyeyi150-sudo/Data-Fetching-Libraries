
import { NavLink } from "react-router-dom";
import { ShoppingBag, Layers3, Plus } from "lucide-react";

const links = [
  { to: "/", label: "Shop", icon: ShoppingBag, end: true },
  { to: "/categories", label: "Categories", icon: Layers3 },
  { to: "/addproduct", label: "Add Product", icon: Plus },
];

export default function CatalogNav() {
  return (
    <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
      {links.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex items-center gap-2 rounded-full px-3 py-2.5 text-xs font-semibold transition-all duration-200 sm:px-4 sm:text-sm ${
              isActive
                ? "bg-espresso text-white shadow-sm"
                : "text-muted hover:bg-cream hover:text-espresso"
            }`
          }
        >
          <Icon size={15} strokeWidth={1.8} />
          <span className="hidden sm:inline">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
