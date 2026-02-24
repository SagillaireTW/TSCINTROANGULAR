export class Person {
    public name?: string;
    private address?: string;

    constructor() {
        this.name = 'Sagilaire';
        this.address = 'Colombia';
    };
};

const ironMan = new Person();

console.log(ironMan);

