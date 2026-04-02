import { Product } from "./Product.js";
import { calculateProductTax } from "../utils/taxCalculator.js";

export class PhysicalProduct extends Product {
    weight: number;
   
    constructor(sku: string, name: string, price: number, weight: number, tax: number) {
        super(sku, name, price);
        this.weight = weight;
        this.tax = tax;
    }
    // public getPriceWithTax(): string {
    //     return `Product price With ${this.tax}% tax: $${calculateProductTax(this, this.tax)}`;
    // }

    // return the formatted weight
    public getWeight(): string {
        return `${this.weight.toFixed(1)} kg`;
    }
}

