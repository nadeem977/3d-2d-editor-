import { create } from "zustand";
import { products } from "../config/products";

const defaultProduct = products[0];

export const useProductStore = create((set) => ({
  products,
  selectedProductId: defaultProduct?.id ?? "",
  setSelectedProductId: (id) => set({ selectedProductId: id }),
}));
