import {Grid2D} from '../utils';

export default (rawInput: string): [(number | string)?, (number | string)?] => {
    const connections = new Map<number, Set<number>>();
    const parseConnections = (line: string) => {
        const [node, neighbors] = line.split('-');

        const a = connections.get(+node) || new Set<number>();
        for (const neighbor of neighbors.split(',')) {
            a.add(+neighbor);

            const b = connections.get(+neighbor) || new Set<number>();
            b.add(+node);
            connections.set(+neighbor, b);
        }
        connections.set(+node, a);
    };
    rawInput.split('\n').map(parseConnections);

    const size = Math.sqrt(connections.size);
    const grid = new Grid2D<number>(size, size);
    const placed = new Set<number>();

    const firstCorner = connections.entries().find(([_, neighbors]) => neighbors.size == 2)![0];
    placed.add(firstCorner);
    grid.set(0, 0, firstCorner);

    const firstEdge = [...connections.get(firstCorner)!.values()][0];
    placed.add(firstEdge);
    grid.set(0, 1, firstEdge);

    for (let x = 2; x < size; x++) {
        const previous = grid.get(0, x - 1)!;
        const neighbors = connections.get(previous)!;
        const nextPiece = [...neighbors.values()].find(node => connections.get(node)!.size != 4 && !placed.has(node))!;
        placed.add(nextPiece);
        grid.set(0, x, nextPiece);
    }

    for (let y = 1; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const topNeighbor = grid.get(y - 1, x)!;
            const options = connections.get(topNeighbor)!;
            const nextPiece = [...options.values()].find(node => !placed.has(node))!;
            placed.add(nextPiece);
            grid.set(y, x, nextPiece);
        }
    }

    [1, 2, 3, 2026].map(node => {
        console.log(node, grid.findValue(node).reverse());
    });

    /**
The light with ID 1 goes at coordinates 47,30.
The light with ID 2 goes at coordinates 29,59.
The light with ID 3 goes at coordinates 56,35.

shift x 34 to the right
invert x around x=47
shift y 26 to the right

    1       2       3       2026
old 13, 4   31,33    4, 9   16,26
new 47,30   29,59   56,35   44,52
     */

    return [
        grid.get((size - 1) / 2, (size - 1) / 2),
        '44,52',
    ];
};
