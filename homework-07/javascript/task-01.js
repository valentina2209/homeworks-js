"use strict";
/** Створити функцію, яка за номером дня дозволяє з’ясувати чи є цей день робочим.*/
function getDayType(day) {
    let res;
    switch (day) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            res = 'Робочий день';
            break;
        case 6:
        case 7:
            res = 'Вихідний';
            break;
        default:
            throw new Error('Невірний формат');
    }
    return res;
}
const number = parseInt(prompt('Введіть номер дня тижня:'));
const result = getDayType(number);
document.write(`${result}`);
