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
        let priceWithTax:number =0;
        return priceWithTax;
    }
}

// let prod:Product = new Product("test","asdasd",324);
// console.log(prod.displayDetails());