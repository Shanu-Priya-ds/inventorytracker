import { Product } from "./Product.js";

export class DigitalProduct extends Product {
    fileSize: number;

    constructor(sku: string, name: string, price: number, fileSize: number) {
        super(sku, name, price);
        this.fileSize = fileSize;
        this.tax = 0;
    }
    //no tax for digital products
    getPriceWithTax(): number {
        return this.getPrice();
    }

    getFileSize(): string {
        return `${this.fileSize} MB`;
    }
}