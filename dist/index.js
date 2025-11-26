"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("./models/Product");
const apiService_1 = require("./services/apiService");
const discountCalculator_1 = require("./utils/discountCalculator");
const taxCalculator_1 = require("./utils/taxCalculator");
const errorHandler_1 = require("./utils/errorHandler");
async function runApp() {
    try {
        const products = await (0, apiService_1.fetchProducts)();
        products.forEach((p) => {
            const product = new Product_1.Product(p.id, p.title, p.price, p.discountPercentage, p.category);
            product.displayDetails();
            const discount = (0, discountCalculator_1.calculateDiscount)(product.price, product.discountPercentage);
            const tax = (0, taxCalculator_1.calculateTax)(product.price, product.category);
            const finalPrice = product.price - discount + tax;
            console.log(`Discount: $${discount.toFixed(2)} | Tax: $${tax.toFixed(2)} | Final Price: $${finalPrice.toFixed(2)}\n`);
        });
    }
    catch (err) {
        (0, errorHandler_1.logError)(err);
    }
}
runApp();
