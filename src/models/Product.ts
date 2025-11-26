export class Product {
  constructor(
    public id: number,
    public title: string,
    public price: number,
    public discountPercentage: number,
    public category: string
  ) {}

  displayDetails(): void {
    console.log(`Product: ${this.title} | Category: ${this.category} | Price: $${this.price.toFixed(2)}`);
  }

  getPriceWithDiscount(): number {
    const discount = (this.price * this.discountPercentage) / 100;
    return this.price - discount;
  }
}
