"use client";

import { Product } from "@/types/product";

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Hydrating Shampoo",
    description: "Gentle formula for all hair types. Enriched with argan oil.",
    price: 24.99,
    category: "Hair",
    isNew: true,
    isOnSpecial: false,
    isOnPromotion: true,
    imageUrl: "",
  },
  {
    id: "2",
    name: "Repair Serum",
    description: "Deep conditioning serum for damaged ends.",
    price: 32.5,
    category: "Hair",
    isNew: false,
    isOnSpecial: true,
    isOnPromotion: false,
    imageUrl: "",
  },
  {
    id: "3",
    name: "Vitamin C Face Cream",
    description: "Brightening daily moisturizer with SPF 15.",
    price: 45.0,
    category: "Skin",
    isNew: true,
    isOnSpecial: false,
    isOnPromotion: false,
    imageUrl: "",
  },
];

export let productsStore: Product[] = [...initialProducts];

export function getProducts(): Product[] {
  return productsStore;
}

export function addProduct(product: Omit<Product, "id">): Product {
  const id = crypto.randomUUID();
  const newProduct: Product = { ...product, id, imageUrl: product.imageUrl || "" };
  productsStore = [...productsStore, newProduct];
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const index = productsStore.findIndex((p) => p.id === id);
  if (index === -1) return null;
  productsStore = productsStore.map((p) =>
    p.id === id ? { ...p, ...updates } : p
  );
  return productsStore.find((p) => p.id === id) ?? null;
}

export function deleteProduct(id: string): boolean {
  const prev = productsStore.length;
  productsStore = productsStore.filter((p) => p.id !== id);
  return productsStore.length < prev;
}
