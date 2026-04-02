import { Product } from "../models/Product.js";

export function calculateTax(product:Product, taxPercentage:number):number{
    let priceIncludingTax = (product.price*(taxPercentage/100)) + product.price;
    
    return priceIncludingTax;
}