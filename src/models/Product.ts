import { calculateProductTax } from "../utils/taxCalculator.js";
import type { DiscountableProduct } from "./DiscountableProduct.js";

export class Product{
    private sku: string;
    private name: string;
    private price: number;
    protected tax: number = 5;//set the default tax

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

    public getPriceWithTax(): number {//for now harcode the default tax rate and 
        let tax = calculateProductTax(this, 5);
        return tax + this.price;
        //return `Product price With ${this.tax}% of tax: : $ ${priceWithTax}`;
    }

   
}