interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
};

interface Details {
    author: string;
    year: number;
};

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: 'MONACO',
    details: {
        author: 'Bad Bunny',
        year: 2023
    },
};

const { song, songDuration, details } = audioPlayer;
const { author } = details;

console.log(`Song: ${song}`);
console.log(`Duration: ${songDuration}`);
console.log(`Author: ${author}`);

export {};
