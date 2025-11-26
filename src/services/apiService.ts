import { AppError } from "../utils/errorHandler";

const API_URL = "https://dummyjson.com/products";

type RawProduct = {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  category: string;
};

export async function fetchProducts(): Promise<RawProduct[]> {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new AppError("Failed to fetch products", response.status);
    }
    const data = await response.json();
    return data.products as RawProduct[];
  } catch (err) {
    throw new AppError("API request failed");
  }
}
