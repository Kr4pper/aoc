import {counter} from '../utils';

export default (rawInput: string): [(number | string)?, (number | string)?] => {
    const sorted = [...counter(rawInput.split('\n').map(Number)).entries()].sort(([_, a], [__, b]) => b - a);

    return [
        sorted.filter((_, idx) => idx <= 2).reduce((res, v) => res * v[0], 1),
        sorted.filter((_, idx) => idx >= sorted.length - 3).reduce((res, v) => res * v[0], 1),
    ];
};
