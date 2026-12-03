"use strict";
/** Вивести таблицю з одним рядком і 7 стовпцями. */
if (confirm('Почати тестування?')) {
    document.write('<table border="1">');
    document.write('<tr>');
    for (let column = 1; column <= 7; column++) {
        document.write(`<td>${column}</td>`);
    }
    document.write('</tr>');
    document.write('</table>');
}
