"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X } from "lucide-react";
import { productFormSchema, type ProductFormSchema } from "@/lib/validations/product";
import { Product } from "@/types/product";
import Switch from "@/components/Switch";

type ProductFormModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProductFormSchema) => void;
  initialValues?: Product | null;
};

const categories: { value: Product["category"]; label: string }[] = [
  { value: "Hair", label: "Hair" },
  { value: "Skin", label: "Skin" },
  { value: "Nails", label: "Nails" },
];

export default function ProductFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialValues,
}: ProductFormModalProps) {
  const isEdit = !!initialValues;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<ProductFormSchema>({
    resolver: zodResolver(productFormSchema),
    defaultValues: initialValues
      ? {
          name: initialValues.name,
          description: initialValues.description,
          price: initialValues.price,
          category: initialValues.category,
          isNew: initialValues.isNew,
          isOnSpecial: initialValues.isOnSpecial,
          isOnPromotion: initialValues.isOnPromotion,
          imageUrl: initialValues.imageUrl || "",
        }
      : {
          name: "",
          description: "",
          price: 0,
          category: "Hair",
          isNew: false,
          isOnSpecial: false,
          isOnPromotion: false,
          imageUrl: "",
        },
  });

  const isNew = watch("isNew");
  const isOnSpecial = watch("isOnSpecial");
  const isOnPromotion = watch("isOnPromotion");

  useEffect(() => {
    if (!isOpen) return;
    if (initialValues) {
      reset({
        name: initialValues.name,
        description: initialValues.description,
        price: initialValues.price,
        category: initialValues.category,
        isNew: initialValues.isNew,
        isOnSpecial: initialValues.isOnSpecial,
        isOnPromotion: initialValues.isOnPromotion,
        imageUrl: initialValues.imageUrl || "",
      });
    } else {
      reset({
        name: "",
        description: "",
        price: 0,
        category: "Hair",
        isNew: false,
        isOnSpecial: false,
        isOnPromotion: false,
        imageUrl: "",
      });
    }
  }, [isOpen, initialValues, reset]);

  function handleClose() {
    reset();
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden
      />
      <div className="relative w-full max-w-lg rounded-xl border border-surface-border bg-white shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between border-b border-surface-border bg-white px-6 py-4">
          <h2 className="text-lg font-semibold text-charcoal">
            {isEdit ? "Edit Product" : "Add Product"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-charcoal/60 transition-colors hover:bg-surface-muted hover:text-charcoal"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form
          onSubmit={handleSubmit((data) => {
            onSubmit(data);
            handleClose();
          })}
          className="space-y-5 p-6"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-charcoal">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              className="mt-1 w-full rounded-lg border border-surface-border bg-white px-4 py-2.5 text-charcoal placeholder:text-charcoal/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              placeholder="Product name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-charcoal">
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              {...register("description")}
              className="mt-1 w-full rounded-lg border border-surface-border bg-white px-4 py-2.5 text-charcoal placeholder:text-charcoal/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent resize-none"
              placeholder="Product description"
            />
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-charcoal">
              Price <span className="text-red-500">*</span>
            </label>
            <div className="mt-1 flex rounded-lg border border-surface-border bg-white focus-within:border-accent focus-within:ring-1 focus-within:ring-accent">
              <span className="flex items-center pl-4 text-charcoal/60">R</span>
              <input
                id="price"
                type="number"
                step="0.01"
                min="0"
                {...register("price", { valueAsNumber: true })}
                className="w-full border-0 bg-transparent py-2.5 pr-4 pl-1 text-charcoal focus:outline-none"
                placeholder="0.00"
              />
            </div>
            {errors.price && (
              <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-charcoal">
              Category
            </label>
            <select
              id="category"
              {...register("category")}
              className="mt-1 w-full rounded-lg border border-surface-border bg-white px-4 py-2.5 text-charcoal focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            >
              {categories.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4 rounded-lg border border-surface-border bg-surface-muted/50 p-4">
            <span className="block text-sm font-medium text-charcoal">Status</span>
            <div className="flex flex-wrap gap-6">
              <Switch
                checked={isNew}
                onChange={(v) => setValue("isNew", v)}
                label="Is New"
              />
              <Switch
                checked={isOnSpecial}
                onChange={(v) => setValue("isOnSpecial", v)}
                label="Is on Special"
              />
              <Switch
                checked={isOnPromotion}
                onChange={(v) => setValue("isOnPromotion", v)}
                label="Is on Promotion"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-lg border border-surface-border bg-white py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-surface-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-accent py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dark focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              {isEdit ? "Save changes" : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
