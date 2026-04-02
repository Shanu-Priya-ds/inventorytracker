import { Product } from "./Product.js";

export class DigitalProduct extends Product{
    fileSize:number;

    constructor(sku: string, name: string, price: number, fileSize: number){
        super(sku, name, price);
        this.fileSize = fileSize;
       
    }
    //no tax for digital products
    getPriceWithTax():string{
        return `Product with 0 tax: $${this.getPrice()}`;
    }
    
    getFileSize():string{
        return `${this.fileSize} MB`;
    }
}