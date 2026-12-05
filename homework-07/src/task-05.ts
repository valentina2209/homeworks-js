/**
 * Створити окремі функції, які для 4 чисел знаходять: 
 * 1.суму;
 * 2.добуток; 
 * 3.середнє арифметичне; 
 * 4.мінімальне значення.
 */

function getSum(num1: number, num2: number, num3: number, num4: number): number {
    return num1 + num2 + num3 + num4
}

function getMultiplication(num1: number, num2: number, num3: number, num4: number): number {
    return num1 * num2 * num3 * num4
}

function getArithmeticMean(num1: number, num2: number, num3: number, num4: number): number {
    return (num1 + num2 + num3 + num4) / 4
}

function getMinimumValue(num1: number, num2: number, num3: number, num4: number): number {
    return Math.min(num1,num2,num3,num4)
}

const num1 = parseFloat(prompt('Введіть 1 число')!)
const num2 = parseFloat(prompt('Введіть 2 число')!)
const num3 = parseFloat(prompt('Введіть 3 число')!)
const num4 = parseFloat(prompt('Введіть 4 число')!)

const sum = getSum(num1, num2, num3, num4)
const multiplication = getMultiplication(num1, num2, num3, num4)
const arithmeticMean = getArithmeticMean(num1, num2, num3, num4)
const minimumValue = getMinimumValue(num1, num2, num3, num4)

document.write(`
      <p>
        Сума чисел: <strong>${sum}</strong><br>
        Добуток чисел: <strong>${multiplication}</strong><br>
        Середнє арифметичне: <strong>${arithmeticMean}</strong><br>
        Мінімальне значення: <strong>${minimumValue}</strong>
      </p>
`);