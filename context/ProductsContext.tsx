"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Product } from "@/types/product";
import * as store from "@/lib/store";

type ProductsContextType = {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  refreshProducts: () => void;
};

const ProductsContext = createContext<ProductsContextType | null>(null);

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(store.getProducts());
  }, []);

  const refreshProducts = useCallback(() => {
    setProducts(store.getProducts());
  }, []);

  const addProduct = useCallback((product: Omit<Product, "id">) => {
    store.addProduct(product);
    setProducts(store.getProducts());
  }, []);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    store.updateProduct(id, updates);
    setProducts(store.getProducts());
  }, []);

  const deleteProduct = useCallback((id: string) => {
    store.deleteProduct(id);
    setProducts(store.getProducts());
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        products,
        setProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        refreshProducts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used within ProductsProvider");
  return ctx;
}
