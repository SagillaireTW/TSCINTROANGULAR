
export function whatsMyType<T>(arg: T): T {
    return arg;
};

const amIString = whatsMyType('Hola mundo!');
const amINumber = whatsMyType(10);
const amIArray = whatsMyType([1,2,3]);

console.log(amIString.toUpperCase());
console.log(amINumber.toFixed(2));
console.log(amIArray.join(', '));
