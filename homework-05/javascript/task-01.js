"use strict";
/**
Вивести з використанням циклів маркований список
з випадковими числами (1-100). Кількість випадкових чисел
вводиться користувачем.
*/
if (confirm('Почати тестування?')) {
    const minNumber = 1;
    const maxNumber = 100;
    let userNumber = parseInt(prompt('Введіть бажану кількість випадкових чисел:'));
    let result = '';
    for (let i = 1; i <= userNumber; i++) {
        let randomNumber = minNumber + Math.floor(Math.random() * (maxNumber - minNumber + 1));
        result += `<li>${randomNumber}</li>`;
    }
    document.write(`
        <style>
            .random-list {
                max-width: 780px;
                list-style: none;
            }
            .random-list li {
                margin-bottom: 6px;
                color: #dddee2;
            }
            .random-list li:last-child {
                margin-bottom: 0;
            }
        </style>
        <ul class ='random-list'>  
            ${result}
        </ul>
    `);
}
