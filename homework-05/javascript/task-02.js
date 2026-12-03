"use strict";
/** Задача 0. Вивести на екран 8 кнопок з написом “Hello”. */
if (confirm('Почати тестування?')) {
    for (let i = 0; i < 8; i++) {
        document.write(`
            <style>
            button {
            width: 100px;
            cursor: pointer;
            padding: 5px;
            background-color: rgba(30, 41, 59, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 20px;
            color: #94a3b8;
            }
            </style>
        <button>Hello</button>
        `);
    }
}
