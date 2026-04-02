import { calculateTax } from "../utils/taxCalculator.js";

export class Product {
    sku: string;
    name: string;
    price: number;
    
    constructor(sku: string, name: string, price: number) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
    displayDetails():string{
        return `${this.sku} ${this.name} ${this.price}`;
    }

    getPriceWithTax():number{
        return calculateTax(this, 5);
    }
}

// let prod:Product = new Product("test","asdasd",324);
// console.log(prod.displayDetails());