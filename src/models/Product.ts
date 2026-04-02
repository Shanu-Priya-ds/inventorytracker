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
    displayDetails(){
        console.log(`SKU Number: ${this.sku}\nProduct Name: ${this.name}\nPrice: ${this.price}`);
    }

    getPriceWithTax():string{
        return `Product price with Tax: $${calculateTax(this, 5)}`;
    }
}

// let prod:Product = new Product("test","asdasd",324);
// console.log(prod.displayDetails());