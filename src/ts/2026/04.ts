export default (rawInput: string): [(number | string)?, (number | string)?] => {
    const barcodes = rawInput.split('\n');

    const validate = (barcode: string, chunkSize: number) => {
        for (let digitIdx = 0; digitIdx < chunkSize; digitIdx++) {
            let assignedDigit = undefined;

            for (let chunkIdx = 0; chunkIdx <= Math.ceil(barcode.length / chunkSize); chunkIdx++) {
                const tmpIdx = chunkSize * chunkIdx + digitIdx;
                if (tmpIdx >= barcode.length) continue;

                const digit = barcode[chunkSize * chunkIdx + digitIdx];
                if (digit === '?') continue;

                if (!assignedDigit) {
                    assignedDigit = digit;
                    continue;
                }

                if (assignedDigit !== digit) {
                    return false;
                }
            }
        }

        return true;
    };

    const getScore = (barcode: string) => {
        for (let chunkSize = 1; chunkSize <= barcode.length; chunkSize++) {
            if (validate(barcode, chunkSize)) {
                return chunkSize;
            }
        }
        throw new Error('unreachable');
    };

    return [
        barcodes.reduce((sum, code) => sum + getScore(code), 0),
        getScore(barcodes.join('').trim()),
    ];
};
