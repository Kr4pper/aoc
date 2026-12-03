import {Grid2D} from '../utils';

export default (rawInput: string): [(number | string)?, (number | string)?] => {
    const map = Grid2D.parse(rawInput.split('\n').map(line => line.split('').map(v => v === '#' ? 1 : 0)));

    let p1squares = 0;
    let p2squares = 0;
    for (let x = 0; x < map.width; x++) {
        for (let y = 0; y < map.height; y++) {
            if (!map.get(x, y)) continue;

            for (let dx = 1; dx < map.width - x; dx++) {
                if (
                    map.get(x + dx, y)
                    && map.get(x + dx, y + dx)
                    && map.get(x, y + dx)
                ) {
                    p1squares++;
                };

                for (let dy = 0; dy < map.height - y; dy++) {
                    if (
                        map.get(x + dx, y + dy)
                        && map.get(x + dx - dy, y + dx + dy)
                        && map.get(x - dy, y + dx)
                    ) {
                        p2squares++;
                    };
                }
            }
        }
    };

    return [
        p1squares,
        p2squares,
    ];
};
