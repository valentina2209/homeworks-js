"use strict";
/** Створити функцію, яка за номером місяця повертає пору року, до
    якої відноситься цей місяць.
*/
function getSeason(month) {
    let res;
    switch (month) {
        case 12:
        case 1:
        case 2:
            res = 'Зима';
            break;
        case 3:
        case 4:
        case 5:
            res = 'Весна';
            break;
        case 6:
        case 7:
        case 8:
            res = 'Літо';
            break;
        case 9:
        case 10:
        case 11:
            res = 'Осінь';
            break;
        default:
            throw new Error('Невірний формат');
    }
    return res;
}
const month = parseInt(prompt('Введіть номер місяця:'));
const season = getSeason(month);
document.write(`${season}`);
