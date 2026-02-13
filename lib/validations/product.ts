import { z } from "zod";

const categoryEnum = z.enum(["Hair", "Skin", "Nails"]);

export const productFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string(),
  price: z.number().positive("Price must be a positive number"),
  category: categoryEnum,
  isNew: z.boolean(),
  isOnSpecial: z.boolean(),
  isOnPromotion: z.boolean(),
  imageUrl: z.string().optional(),
});

export type ProductFormSchema = z.infer<typeof productFormSchema>;
