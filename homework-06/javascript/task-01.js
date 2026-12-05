"use strict";
/** Побудувати ялинку */
if (confirm('Побудувати ялинку')) {
    const tiersCount = 3;
    const rowsCount = 5;
    const symbol = 'o';
    document.write('<div style="font-family: monospace; line-height: 1.4;">');
    for (let tier = 1; tier <= tiersCount; tier++) {
        for (let row = 1; row <= rowsCount; row++) {
            let line = '';
            for (let count = 1; count <= row; count++) {
                line += symbol;
            }
            document.write(`${line}<br>`);
        }
    }
    document.write('</div>');
}
