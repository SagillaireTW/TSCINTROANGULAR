export class Person {
    // public name: string;
    // private address: string;

    constructor(
        public name: string,
        private address: string = 'No address',
    ) {};
};

const ironMan = new Person('Iron Man', 'New York');

console.log(ironMan);
