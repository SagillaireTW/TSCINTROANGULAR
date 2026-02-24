export class Person {
    // public name: string;
    // private address: string;

    constructor(
        public name: string,
        private address: string = 'No address',
    ) {};
};

// export class Hero extends Person {
//     constructor(
//         public alterEgo: string,
//         public age: number,
//         public realname: string,
//     ) {
//         super(realname, 'NY');
//     };
// };

export class Hero {

    // public person: Person;
    
    constructor(
        public alterEgo: string,
        public age: number,
        public realname: string,
        public person: Person,
    ) {
        // this.person = new Person(realname);
    };
};
const sagilaire = new Person('Sagilaire', 'Colombia')
const ironMan = new Hero('Iron Man', 40, 'Tony', sagilaire);

console.log(ironMan);
