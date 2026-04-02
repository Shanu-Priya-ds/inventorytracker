import { calculateTax } from "../utils/taxCalculator.js";

export class Product {
    private sku: string;
    private name: string;
    private price: number;

    constructor(sku: string, name: string, price: number) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }

    public getPrice(): number {
        return this.price;
    }
    public displayDetails() {
        console.log(`SKU Number: ${this.sku}\nProduct Name: ${this.name}\nPrice: ${this.price}`);
    }

    public getPriceWithTax(): string {
        return `Product price with Tax: $${calculateTax(this, 5)}`;
    }
}