"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Product } from "@/types/product";

type ProductTableProps = {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
};

function StatusTag({ label, variant }: { label: string; variant: "new" | "special" | "promo" }) {
  const styles = {
    new: "bg-charcoal/10 text-charcoal",
    special: "bg-accent/15 text-accent-dark",
    promo: "bg-accent-light/30 text-accent-dark",
  };
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[variant]}`}
    >
      {label}
    </span>
  );
}

export default function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-surface-border bg-white p-12 text-center text-charcoal/60">
        No products yet. Add your first product to get started.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-surface-border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-surface-border bg-surface-muted/50">
              <th className="px-4 py-3 font-semibold text-charcoal sm:px-6">Name</th>
              <th className="px-4 py-3 font-semibold text-charcoal sm:px-6">Category</th>
              <th className="px-4 py-3 font-semibold text-charcoal sm:px-6">Price</th>
              <th className="px-4 py-3 font-semibold text-charcoal sm:px-6">Status</th>
              <th className="px-4 py-3 font-semibold text-charcoal sm:px-6 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-surface-border last:border-0 hover:bg-surface-muted/30 transition-colors"
              >
                <td className="px-4 py-3 font-medium text-charcoal sm:px-6">
                  {product.name}
                </td>
                <td className="px-4 py-3 text-charcoal/80 sm:px-6">{product.category}</td>
                <td className="px-4 py-3 text-charcoal sm:px-6">
                  R {product.price.toFixed(2)}
                </td>
                <td className="px-4 py-3 sm:px-6">
                  <div className="flex flex-wrap gap-1.5">
                    {product.isNew && <StatusTag label="New" variant="new" />}
                    {product.isOnSpecial && (
                      <StatusTag label="Special" variant="special" />
                    )}
                    {product.isOnPromotion && (
                      <StatusTag label="Promotion" variant="promo" />
                    )}
                    {!product.isNew && !product.isOnSpecial && !product.isOnPromotion && (
                      <span className="text-charcoal/50">—</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 sm:px-6">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(product)}
                      className="rounded-lg p-2 text-charcoal/70 transition-colors hover:bg-surface-muted hover:text-accent"
                      aria-label="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(product)}
                      className="rounded-lg p-2 text-charcoal/70 transition-colors hover:bg-red-50 hover:text-red-600"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
