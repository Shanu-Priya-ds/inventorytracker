import { Product } from "../models/Product.js";

export function calculateTax(product:Product, taxPercentage:number):number{
    let priceIncludingTax = (product.getPrice()*(taxPercentage/100)) + product.getPrice();
    
    return priceIncludingTax;
}