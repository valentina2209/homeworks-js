"use strict";
/** Інвестор вклав S тис. грн на 20 років під 20% річних.
 * Визначити за допомогою циклів суму, яку він одержить (без оподаткування).
*/
if (confirm('Розрахувати суму інвестиції за 20 років?')) {
    const rawDeposit = parseFloat(prompt('Введіть суму вкладу (у тис.грн):'));
    const years = 20;
    const annualRate = 0.2;
    if (!Number.isNaN(rawDeposit) && rawDeposit > 0) {
        let totalAmount = rawDeposit;
        for (let year = 1; year <= years; year++) {
            totalAmount += totalAmount * annualRate;
        }
        document.write(`
            <p>
                Початковий вклад: <strong>${rawDeposit.toFixed(2)} тис.грн</strong><br>
                Сума через ${years} років (під 20% річних): <strong>${totalAmount.toFixed(2)} тис.грн</strong>
            </p>
        `);
    }
    else {
        document.write("Невірний формат даних, введіть число більше за 0");
    }
}
