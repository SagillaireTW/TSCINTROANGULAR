import { taxCalculation, type Product } from "./06-function-destructuring";

const shoppingCart: Product[] = [
    {
        description: 'iPhone 16 Pro Max',
        price: 1100.0,
    },
    {
        description: 'AirPad 11',
        price: 550.0,
    }
];

const [total, tax] = taxCalculation({
    products: shoppingCart,
    tax: 0.15
});

console.log(`Total: ${total}`);
console.log(`Tax: ${tax}`);
