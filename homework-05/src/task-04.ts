/** Вивести на екран номери місяців весни і літа (від 3 до 8) */

if (confirm('Почати тестування?')) {
    for (let monthNum = 3; monthNum <= 8; monthNum++) {
        // const monthNum = parseInt(prompt('Введіть номер літнього або весняного місяця (від 3 до 8):')!)
        
        document.write(
        `
            ${monthNum}
        `
        )
    }
}