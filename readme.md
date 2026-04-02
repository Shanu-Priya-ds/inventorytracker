# Inventory Tracker

- This project is a simple object-oriented inventory tracker using TypeScript to display the product details with price.

## Reflection

### How does TypeScript enforce type safety in this object-oriented program?
- Typescript enforces to add type safety for all the attributes and function which returns any value.
- Also, It enforces the attribute values always to be initialized before using it in the program.

#### How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
- Inheritance is achieved by creating a parent Product class which has the basic details for any type of product.
- By extending the Product class in PhysicalProduct and DigitalProduct, the child classes by default get the parent's class attirbutes and function. This reduces the code duplication. 

### What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
- By adding 'private' access modifier to the variables, we restrict the attributes are protected inside the class, which means that the attributes cannot be modified outside the class.
- and using getter method, we can read the value, 
- These two makes the `Product` class as encapsulated. 

### If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?
Extending the product class in SubscriptionProduct by inheritance,
- gives SubscriptionProduct to re-use the common functionalities in the Product class without rewriting the same code.
- override the shared behaviour without modifying the existing code, ex: Tax calculation is a common behaviour for all the product but the tax calculation logic may differ for each product, so we can override it in child class. 