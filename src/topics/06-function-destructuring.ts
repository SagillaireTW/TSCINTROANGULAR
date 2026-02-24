
interface Product {
    description: string;
    price: number;
};

const iPhone: Product = {
    description: 'iPhone 16 Pro Max',
    price: 1100.0,
};

const airPad: Product = {
    description: 'AirPad 11',
    price: 550.0,
};

const shoppingCart = [iPhone, airPad];
const tax = 0.15;

interface TaxCalculationOption {
    tax: number;
    products: Product[]
};

const taxCalculation = (options: TaxCalculationOption): number[] => {
    let total: number = 0;

    options.products.forEach(product => {
        total += product.price;
    })

    return [total, options.tax];
};

const result: number[] = taxCalculation({
    products: shoppingCart,
    tax
})

console.log(`Total: ${result[0]}`);
console.log(`Tax: ${result[1]}`);

export { }
