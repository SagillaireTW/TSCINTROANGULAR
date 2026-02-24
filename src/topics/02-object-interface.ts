let skills: string[] = ['Bash', 'Counter', 'Healing'];

interface Character {
    name: string;
    hp: number;
    skills: typeof skills;
    hometown?: string;
}

const sagilaire: Character = {
    name: 'Sagilaire',
    hp: 100,
    skills: ['Bash', 'Counter'],
};

sagilaire.hometown = 'Caribean city'

console.table(sagilaire);

export {};
