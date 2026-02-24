
function classDecorator<T extends { new(...args: any[]): {} }>(
    constructor: T
) {
    return class extends constructor {
        newProperty = 'New Property';
        hello = 'override';
    }
};

@classDecorator
export class SuperClass {
    public myproperty: string = '1231e';

    print() {
        console.log('Hola mundo SUPER!');
    };
};

console.log(SuperClass);

const myClass = new SuperClass();
console.log(myClass);
