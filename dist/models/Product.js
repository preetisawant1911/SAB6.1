"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(id, title, price, discountPercentage, category) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.discountPercentage = discountPercentage;
        this.category = category;
    }
    displayDetails() {
        console.log(`Product: ${this.title} | Category: ${this.category} | Price: $${this.price.toFixed(2)}`);
    }
    getPriceWithDiscount() {
        const discount = (this.price * this.discountPercentage) / 100;
        return this.price - discount;
    }
}
exports.Product = Product;
