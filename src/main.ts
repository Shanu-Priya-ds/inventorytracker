import { DigitalProduct } from "./models/DigitalProduct.js";
import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { Product } from "./models/Product.js";
let listOfProd:Product[] = []; 
let physicalProd:Product = new PhysicalProduct("LAP-HP-PRO-16-512-A1", "Laptop", 500, 2,10);
let physicalProd1:Product = new PhysicalProduct("LAP-HP-PRO-16-512-", "Computer", 500, 2,5);
let digitalProd:Product = new DigitalProduct("EBK-FIC-EPB-01", "Fiction Ebook", 20, 5000);

listOfProd.push(physicalProd);
listOfProd.push(digitalProd);

console.log("=====Product Inventory=====")
listOfProd.forEach((product)=>{
    product.displayDetails();
    console.log(`Price with tax: ${product.getPriceWithTax()} \n`);
});
//clear the inventory
//listOfProd=[];