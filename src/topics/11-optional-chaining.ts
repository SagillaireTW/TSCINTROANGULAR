export interface Passenger {
    name: string;
    children?: string[];
};

const passengerOne: Passenger = {
    name: 'Juan',
};

const passengerTwo: Passenger = {
    name: 'Tammy',
    children: ['Joan', 'Zyra']
};

const printChildren = (passenger: Passenger) => {
    const howManyChildren = passenger.children?.length ?? 0;
    console.log(`${passenger.name} tiene ${howManyChildren} hijos.`);
};

printChildren(passengerOne);
printChildren(passengerTwo);
