export default (rawInput: string): [(number | string)?, (number | string)?] => {
    type Button = (x: number) => number;
    type Operator = (...args: number[]) => Button;

    const append: Operator = toAppend => x => x === 0 ? toAppend : +`${x}${toAppend}`;
    const multiply: Operator = multiplier => x => x * multiplier;
    const divide: Operator = divider => x => Math.floor(x / divider);
    const replace: Operator = (a, b) => x => +(x.toString().replaceAll(a.toString(), b.toString()));
    const octal: Operator = () => x => +x.toString(8);
    const backspace: Operator = () => x => x === 0 ? 0 : +x.toString().slice(0, -1);

    const toButton = (text: string): Button => {
        const appendMatch = text.match(/\[(\d+)\]/);
        if (appendMatch?.length) {
            return append(+appendMatch[1]);
        }

        const multiplyMatch = text.match(/\[\*(\d+)\]/);
        if (multiplyMatch?.length) {
            return multiply(+multiplyMatch[1]);
        }

        const divideMatch = text.match(/\[\/(\d+)\]/);
        if (divideMatch?.length) {
            return divide(+divideMatch[1]);
        }

        const replaceMatch = text.match(/\[(\d+)\-\>(\d+)\]/);
        if (replaceMatch?.length) {
            return replace(+replaceMatch[1], +replaceMatch[2]);
        }

        if (text === '[oct]') {
            return octal();
        }

        if (text === '[bksp]') {
            return backspace();
        }

        throw new Error('unreachable');
    };
    const buttons = rawInput.split(' ').map(toButton);

    // PART 1
    const results = new Set<number>();
    for (const buttonA of buttons) {
        for (const buttonB of buttons) {
            for (const buttonC of buttons) {
                results.add(buttonA(buttonB(buttonC(0))));
            }
        }
    }

    // PART 2
    const visited = new Set<number>();
    const flood = (x: number) => {
        if (x > 9999 || visited.has(x)) return;
        visited.add(x);

        for (const button of buttons) {
            flood(button(x));
        }
    };
    flood(0);

    return [
        results.values().reduce((sum, v) => sum + v, 0),
        [...visited.values()].reduce((sum, v) => sum + v, 0),
    ];
};
