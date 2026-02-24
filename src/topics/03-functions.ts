
function addNumber(a: number, b: number): number {
    return a + b;
};

const addNumbersArrow = (a: number, b: number): number => a + b;

const multiply = (first: number, second?: number, base: number = 20) => first * base;

const result: number = addNumber(1, 2);
const resultArrow: number = addNumbersArrow(2, 3)
const multiplyResult: number = multiply(10);

console.log({ result, resultArrow, multiplyResult });

export {};
