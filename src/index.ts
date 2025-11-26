import { Product } from "./models/Product";
import { fetchProducts } from "./services/apiService";
import { calculateDiscount } from "./utils/discountCalculator";
import { calculateTax } from "./utils/taxCalculator";
import { logError } from "./utils/errorHandler";

async function runApp(): Promise<void> {
  try {
    const products = await fetchProducts();

    products.forEach((p) => {
      const product = new Product(p.id, p.title, p.price, p.discountPercentage, p.category);

      product.displayDetails();

      const discount = calculateDiscount(product.price, product.discountPercentage);
      const tax = calculateTax(product.price, product.category);
      const finalPrice = product.price - discount + tax;

      console.log(
        `Discount: $${discount.toFixed(2)} | Tax: $${tax.toFixed(2)} | Final Price: $${finalPrice.toFixed(2)}\n`
      );
    });
  } catch (err) {
    logError(err);
  }
}

runApp();
