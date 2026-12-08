export default (rawInput: string): [(number | string)?, (number | string)?] => {
    const locations: {[key: string]: [number, number];} = {};
    const offsets: [string, number, number, string][] = [];
    const betweens: [string, string, string][] = [];

    // PART 1

    for (const line of rawInput.split('\n')) {
        const basicMatch = line.match(/^(\w+) is at (\d+)\,(\d+)$/);
        if (basicMatch) {
            locations[basicMatch[1]] = [+basicMatch[2], +basicMatch[3]];
        }

        const offsetMatch = line.match(/^(\w+) is (.\d+)\,(.\d+) from (\w+)$/);
        if (offsetMatch) {
            offsets.push([offsetMatch[1], +offsetMatch[2], +offsetMatch[3], offsetMatch[4]]);
        }

        const betweenMatch = line.match(/^(\w+) is between (\w+) and (\w+)$/);
        if (betweenMatch) {
            betweens.push([betweenMatch[1], betweenMatch[2], betweenMatch[3]]);
        }

    }

    let madeProgress = true;
    while (madeProgress) {
        madeProgress = false;

        for (let i = 0; i < offsets.length; i++) {
            const [node, dx, dy, from] = offsets[i];
            if (locations[from]) {
                locations[node] = [dx + locations[from][0], dy + locations[from][1]];
                offsets.splice(i, 1);
                i++;
                madeProgress = true;
            }
        }

        for (let i = 0; i < betweens.length; i++) {
            const [node, a, b] = betweens[i];
            if (locations[a] && locations[b]) {
                locations[node] = [(locations[a][0] + locations[b][0]) / 2, (locations[a][1] + locations[b][1]) / 2];
                betweens.splice(i, 1);
                i++;
                madeProgress = true;
            }
        }
    }

    // PART 2
    // some kind of linear equation solver issue

    return [
        locations['SHOVEL'].join(','),
    ];
};
