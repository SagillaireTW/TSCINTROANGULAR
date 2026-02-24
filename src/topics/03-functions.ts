
function addNumber(a: number, b: number): number {
    return a + b;
};

const addNumbersArrow = (a: number, b: number): number => a + b;

const multiply = (first: number, second?: number, base: number = 20) => first * base;

// const result: number = addNumber(1, 2);
// const resultArrow: number = addNumbersArrow(2, 3)
// const multiplyResult: number = multiply(10);

// console.log({ result, resultArrow, multiplyResult });

interface Character {
    name: string;
    hp: number;
    showHp: () => void;
};

const healCharacter = ( character: Character, amount: number ) => {
    character.hp += amount;
};

const sagilaire: Character = {
    name: 'Sagilaire',
    hp: 50,
    showHp() {
        console.log(`Puntos de vida ${ this.hp }`)
    },
};

healCharacter(sagilaire, 50);
healCharacter(sagilaire, 10);

sagilaire.showHp();

export {};
