"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateTax = calculateTax;
function calculateTax(price, category) {
    const STANDARD_RATE = 0.0475;
    const GROCERIES_RATE = 0.03;
    const rate = category.toLowerCase() === "groceries" ? GROCERIES_RATE : STANDARD_RATE;
    return price * rate;
}
