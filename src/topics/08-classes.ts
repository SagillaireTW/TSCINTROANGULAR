export class Person {
    // public name: string;
    // private address: string;

    constructor(
        public name: string,
        private address: string = 'No address',
    ) {};
};

export class Hero extends Person {
    constructor(
        public alterEgo: string,
        public age: number,
        public realname: string,
    ) {
        super(realname, 'NY');
    };
};

const ironMan = new Hero('Iron Man', 40, 'Tony');

console.log(ironMan);
