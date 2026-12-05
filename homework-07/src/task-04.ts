/**
 * Створити функцію, яка для 3 заданих чисел 
 * знаходить одночасно декілька результатів: 
 * кількість парних, 
 * кількість додатних,
 * кількість більших за 100. 
*/

function getNumbersInfo(num1: number, num2: number, num3: number): string {
    const evenCount =
    (num1 % 2 === 0 ? 1 : 0) +
    (num2 % 2 === 0 ? 1 : 0) +
    (num3 % 2 === 0 ? 1 : 0);

  const positiveCount =
    (num1 > 0 ? 1 : 0) +
    (num2 > 0 ? 1 : 0) +
    (num3 > 0 ? 1 : 0);

  const over100Count =
    (num1 > 100 ? 1 : 0) +
    (num2 > 100 ? 1 : 0) +
    (num3 > 100 ? 1 : 0);
    
    return `Парних: ${evenCount},<br> додатних: ${positiveCount},<br> більших за 100: ${over100Count}<br>`
    
}

const numb1 = parseFloat(prompt('Введіть перше число:')!)
const numb2 = parseFloat(prompt('Введіть друге число:')!)
const numb3 = parseFloat(prompt('Введіть третє число:')!)

document.write(getNumbersInfo(numb1, numb2, numb3));