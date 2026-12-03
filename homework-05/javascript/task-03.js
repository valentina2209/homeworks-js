"use strict";
/**
 * Користувача поступово вводить показники температури протягом року.
 * Знайти середню температуру.
*/
if (confirm('Почати тестування?')) {
    let sum = 0;
    let count = 0;
    while (true) {
        const rawInput = prompt('Введіть показник температури (або натисніть «Скасувати» для завершення):');
        if (rawInput === null || rawInput.trim() === '') {
            break;
        }
        const inputTemperature = parseFloat(rawInput.replace(',', '.'));
        if (Number.isNaN(inputTemperature)) {
            alert('Введіть коректне число.');
            continue;
        }
        sum += inputTemperature;
        count += 1;
    }
    if (count > 0) {
        const average = sum / count;
        document.write(`<p>Кількість показників: ${count}</p>`);
        document.write(`<p>Середня температура: ${average.toFixed(2)}</p>`);
    }
    else {
        document.write('<p>Жодного показника температури не введено.</p>');
    }
}
