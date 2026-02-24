
export interface Product {
    description: string;
    price: number;
};

// const iPhone: Product = {
//     description: 'iPhone 16 Pro Max',
//     price: 1100.0,
// };

// const airPad: Product = {
//     description: 'AirPad 11',
//     price: 550.0,
// };

// const shoppingCart = [iPhone, airPad];
// const tax = 0.15;

interface TaxCalculationOption {
    tax: number;
    products: Product[]
};

export const taxCalculation = (options: TaxCalculationOption): [number, number] => {
    const { products, tax } = options;

    let total: number = 0;

    products.forEach(({ price }) => {
        total += price;
    })

    return [total, tax];
};

// const [total, totalTax] = taxCalculation({
//     products: shoppingCart,
//     tax
// })

// console.log(`Total: ${total}`);
// console.log(`Tax: ${totalTax}`);

export { }
