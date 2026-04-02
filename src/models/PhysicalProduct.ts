import { Product } from "./Product.js";
import { calculateTax } from "../utils/taxCalculator.js";

class PhysicalProduct extends Product{
    weight:number;


    constructor(sku: string, name: string, price: number, weight:number){
        super(sku, name, price);
        this.weight = weight;
    }
    getPriceWithTax(): number {
        return calculateTax(this, 10);
    }
    
    // return the formatted weight
    getWeight():string{
        return `${this.weight.toFixed(1)} kg`;
    }
}

