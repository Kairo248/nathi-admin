"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useProducts } from "@/context/ProductsContext";
import { Product } from "@/types/product";
import ProductTable from "@/components/ProductTable";
import ProductFormModal from "@/components/ProductFormModal";
import { productFormSchema, type ProductFormSchema } from "@/lib/validations/product";

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Product | null>(null);

  function openAdd() {
    setEditingProduct(null);
    setModalOpen(true);
  }

  function openEdit(product: Product) {
    setEditingProduct(product);
    setModalOpen(true);
  }

  function handleSubmit(data: ProductFormSchema) {
    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: data.name,
        description: data.description,
        price: data.price,
        category: data.category,
        isNew: data.isNew,
        isOnSpecial: data.isOnSpecial,
        isOnPromotion: data.isOnPromotion,
        imageUrl: data.imageUrl ?? editingProduct.imageUrl,
      });
    } else {
      addProduct({
        name: data.name,
        description: data.description,
        price: data.price,
        category: data.category,
        isNew: data.isNew,
        isOnSpecial: data.isOnSpecial,
        isOnPromotion: data.isOnPromotion,
        imageUrl: data.imageUrl ?? "",
      });
    }
    setModalOpen(false);
    setEditingProduct(null);
  }

  function handleDeleteClick(product: Product) {
    setDeleteConfirm(product);
  }

  function handleDeleteConfirm() {
    if (deleteConfirm) {
      deleteProduct(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-charcoal">
            Products
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Manage your salon product inventory
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dark focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      <ProductTable
        products={products}
        onEdit={openEdit}
        onDelete={handleDeleteClick}
      />

      <ProductFormModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleSubmit}
        initialValues={editingProduct}
      />

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-charcoal/40"
            onClick={() => setDeleteConfirm(null)}
            aria-hidden
          />
          <div className="relative w-full max-w-sm rounded-xl border border-surface-border bg-white p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-charcoal">
              Delete product?
            </h3>
            <p className="mt-2 text-sm text-charcoal/70">
              “{deleteConfirm.name}” will be removed from your inventory. This
              cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 rounded-lg border border-surface-border py-2.5 text-sm font-medium text-charcoal hover:bg-surface-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
