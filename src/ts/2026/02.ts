import {counter} from '../utils';

export default (rawInput: string): [(number | string)?, (number | string)?] => {
    const toNumber = (v: string) => ({r: 0, o: 1, y: 2, g: 3, b: 4, v: 5})[v] as number;

    // PART 1
    const getTotalDistance = (input: string) => {
        let distance = 0;
        let pos = 'r';
        for (const x of input.split('\n')[0].split('')) {
            const diff = x == pos ? 6 : (toNumber(x) - toNumber(pos) + 6) % 6;
            distance += diff;
            pos = x;
        }
        return distance;
    };

    // PART 2
    const counts = counter(rawInput.split('').map(toNumber));
    let search = 'roygbv';
    let pos = 0;
    let sorted = '';
    for (let letterIdx = 0; letterIdx <= 6; letterIdx++) {
        for (let testIdx = 0; testIdx <= 6; testIdx++) {
            const test = (pos - testIdx + 6) % 6;
            if (counts.has(test)) {
                sorted += new Array(counts.get(test)).fill(search[test]).join('');
                pos = test;
                counts.delete(test);
                break;
            }
        }
    }

    return [
        getTotalDistance(rawInput),
        getTotalDistance(sorted),
    ];
};
