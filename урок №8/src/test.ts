//=================== ФУНКЦІЇ ===========================
//==============================================
//За номером місяця вивести пору року

// function getSeason(monthNum: number): string {
//   let season: string
//   switch (monthNum) {
//     case 1:
//     case 2:
//     case 12:
//       season = 'Зима'
//       break
//     case 3:
//     case 4:
//     case 5:
//       season = 'Весна'
//       break
//     case 6:
//     case 7:
//     case 8:
//       season = 'Літо'
//       break
//     case 9:
//     case 10:
//     case 11:
//       season = 'Осінь'
//       break
//     default:
//       season = 'wrong season'
//       // throw new Error('wrong season')
//       break
//   }
//   return season
// }
// // -----
// const monthNum = parseInt(prompt(`month`, '1')!)
// const res = getSeason(monthNum)
// // const res = getSeason(12)
// document.write(`Ми підемо на канікули : ${res}`)

//==============================================
//Задача. Створити функцію, яка дозволяє визначити чи вказаний місяць (1-12) є літнім (6-8)
// function isSummer(monthNum: number): boolean {
//   return monthNum >= 6 && monthNum <= 8
// }

// const monthNum = parseInt(prompt(`month`, '1')!)
// const msg = isSummer(monthNum) ? 'Літо' : 'Не літо'
// document.write(msg)

// // if (isSummer(monthNum)) document.write('Літо')
// // else document.write('Не літо')

//==============================================
//Задача. Створити функцію, яка дозволяє визначити чи є працівник пенсіонером(вік >=65)
// function isPensioner(age: number): boolean {
//   return age >= 65
// }
// // ----
// const age = parseInt(prompt(`age`, '')!)
// const personStatus = isPensioner(age) ? 'пенсіонер' : 'не пенсіонер'
// document.write(`The person i in status : ${personStatus}`)

//==============================================
//Задача. Створити функцію, яка дозволяє визначити чи є вказаний день робочим (1-5)
// function isWorkingDay(day: number): boolean {
//   return day >= 1 && day <= 5
// }

// const day = parseInt(prompt(`day`, '1')!)
// document.write(  isWorkingDay(day) ? 'Working' : 'Not working'   )

//==============================================
//Задача. Створити функцію, яка дозволяє визначити за числовим значення значення оцінки (1-12) прописом

//==============================================
// //Задача. Поступово генеруються R номерів робочих днів (1-5) коли буде перевірка. Іван працює тільки по парних днях.  Підрахувати скільки разів під час перевірки буде присутнім Іван.
// function isWorkingDayForIvan(dayNum: number): boolean {
//   return dayNum % 2 === 0
// }

// function getWorkingDaysForIvan(totalCheckNumber: number) {
//   let count = 0
//   for (let i = 0; i < totalCheckNumber; i++) {
//     const randDayNum = 1 + Math.floor(Math.random() * 5)
//     if (isWorkingDayForIvan(randDayNum)) count++
//   }
//   return count
// }

// document.write(`${getWorkingDaysForIvan(10)}`)

// ====================
//Задача. Поступово генеруються R номерів робочих днів (1-5) коли буде перевірка. Іван працює тільки по парних днях.  Підрахувати скільки разів під час перевірки буде присутнім Іван.
// type ivanWorkingDayLogic = (day: number) => boolean

// function getWorkingDaysForIvan(
//   totalCheckNumber: number,
//   isWorkingDayForIvan: ivanWorkingDayLogic,
// ) {
//   let count = 0
//   for (let i = 0; i < totalCheckNumber; i++) {
//     const randDayNum = 1 + Math.floor(Math.random() * 5)
//     if (isWorkingDayForIvan(randDayNum)) count++
//   }
//   return count
// }

// document.write(`${getWorkingDaysForIvan(10, (dayNum) => dayNum % 2 === 0)}`)

//==============================================
//Задача. Поступово генерується R чисел [0-1), для яких знаходять суму та M чисел, для яких знаходять добуток. Визначити що є більшим.

// function getRandSum(numCount: number): number {
//   let s = 0
//   for (let i = 0; i < numCount; i++) {
//     const randNum = Math.random()
//     s += randNum
//   }
//   return s
// }

// function getRandProduct(numCount: number): number {
//   let s = 1
//   for (let i = 0; i < numCount; i++) {
//     const randNum = Math.random()
//     s *= randNum
//   }
//   return s
// }
// //------
// const numCount = parseInt(prompt(`Num count = `, '10')!)

// const sum = getRandSum(numCount)
// const prod = getRandProduct(numCount)

// if (sum > prod) document.write('Більше сума')
// else if (sum < prod) document.write('Більше добуток')
// else document.write('Рівні')

//==============================================
//Задача. Поступово генеруються випадкові числа у вказаному діапазоні. Знайти кількість таких, які більші за М.

//==============================================
//Задача. Поступово генеруються випадкові пари чисел (R -пар) (1-10). Користувач вводить число і виграє, якщо його число співпало хоча би з одним із них. Підрахувати кількість вгаданих чисел.
// function getRandNum(
//   minRandValue: number = 1,
//   maxRandValue: number = 10,
// ): number {
//   return (
//     minRandValue + Math.floor(Math.random() * (maxRandValue - minRandValue + 1))
//   )
// }

// function getGuessedNumber(
//   attemptNumber: number,
//   minRandValue: number = 1,
//   maxRandValue: number = 10,
// ): number {
//   let guessedNumber = 0
//   for (let i = 0; i < attemptNumber; i++) {
//     const num1 = getRandNum(minRandValue, maxRandValue)
//     const num2 = getRandNum(minRandValue, maxRandValue)

//     const userNum = parseInt(prompt(`Your number `, '3')!)
//     if (userNum === num1 || userNum === num2) guessedNumber++
//   }
//   return guessedNumber
// }
// // -----
// document.write(`Guessed: ${getGuessedNumber(3)}`)

//==============================================
//Задача. Створити функцію, яка виводить на екран  числа у вказаному діапазоні

//==============================================
//Задача. Створити функцію, яка виводить на екран можливі значення секунд на годиннику

//==============================================
// З клавіатури вводяться числа до тих пір, поки послідовність є зростаючою або спадною.
// function inputSeq() {
//   let num1 = parseInt(prompt(`Num 1`, '1')!)
//   let num2 = parseInt(prompt(`Num 2`, '3')!)
//   let diff = num2 - num1
//   do {
//     num1 = num2
//     num2 = parseInt(prompt(`Num 2`, '3')!)
//   } while ((num2 - num1) * diff > 0)
// }

// inputSeq()
//==============================================
// Знайти суму цифр числа, що знаходяться між першою цифрою 7 і останньою цифрою 7 (у числі є всього дві цифри 7,  наприклад: 2679328712)
//остання цифра числа num=327      num%10  =7
//позбутися останньої цифри - націло поділити на 10 - num = Math.floor(num/10)
// let num = 2679328712
// //1)Знаходимо першу 7

//==============================================
//Задача. Створити функцію, яка виводить на екран можливі N значень номерів місяців

//==============================================
//Задача. Створити функцію, яка виводить на екран можливі 2 значення номерів літніх місяців
//==============================================

// Задача. За допомогою функцій розробити документ, який має М параграфів (заголовок і якийсь фрагмент тексту). Також сформувати
// за допомогою посилань на параграфи зміст.

//==============================================
//Задача. Задано деякий діапазон років. Вивести на екран не більше ніх К парних років (від початку діапазону).

//==============================================
//Задача. Задано деякий діапазон років. Вивести на екран не більше ніх К парних років (від кінця діапазону).

//==============================================
//Задача. Задано деякий діапазон років. Вивести на екран не більше ніх К високосних років.

//==============================================
//Задача. Задано деякий діапазон років. Вивести на екран К років починаючи з першого високосного року.
//чи високосний рік

//==============================================
//Задача. Задано деякий діапазон років. Вивести на екран не більше ніх К років починаючи з першого високосного року.
//==============================================
//==============================================
//==============================================
//==============================================
//==============================================
//==============================================
//================== МАСИВИ ============================
//==============================================
//==============================================
//==============================================
//==============================================
// //==============================================
// // Згенерувати 5 елементів (1-100 )  і зберегти у масиві

// function getRandArray(arrLength: number): number[] {
//   let arr: number[] = []
//   for (let i = 0; i < arrLength; i++) {
//     const randNum = 1 + Math.floor(Math.random() * 100)
//     arr.push(randNum)
//   }
//   return arr
// }
// // -----
// let myArr = getRandArray(5)
// document.write(`arr : ${myArr}`)
//==============================================
// Ввести 5 елементів з клавітури і зберегти у масиві

// function inputArray(arrLength: number): number[] {
//   let arr: number[] = []
//   for (let i = 0; i < arrLength; i++) {
//     const userNum = parseInt(prompt(`num=`, '2')!)
//     arr.push(userNum)
//   }
//   return arr
// }
// // -----
// let myArr = inputArray(3)
// document.write(`arr : ${myArr}`)

// //==============================================
// //Дано вартості товарів (12,45,67,1212). Знайти суму
// //              0   1    2    3
// const prices = [12, 45, 67, 1212]
// let sum = 0
// for (let i = 0; i <= 3; i++) {
//   sum += prices[i]
// }
// //==============================================
// //Дано вартості товарів (12,45,67,1212). Знайти суму
// //              0   1    2    3
// const prices = [12, 45, 67, 1212]
// let sum = 0
// for (let i = 0; i < prices.length; i++) {
//   sum += prices[i]
// }
// document.write(`sum : ${sum}`)

//==============================================
// let a0 = 23
// let a1 = 34
// let a2 = 2
// let a3 = 46
// let a4 = 1

// let max = a0
// if(a1>max) max = a1
// if(a2>max) max = a2
// if(a3>max) max = a3
// if(a4>max) max = a4
// //==============================================
// //Дано вартості товарів (12,45,67,1212). Знайти найбільший
// //              0   1    2    3
// const prices = [12, 45, 67, 1212]

// let max = prices[0]
// for (let i = 1; i < prices.length; i++) {
//   if (prices[i] > max) max = prices[i]
// }
// document.write(`max : ${max}`)

//==============================================
//Дано вартості товарів (12,45,67,1212). Знайти найбільший. А потім підрахувати скільки є товарів з максимальною ціною
// //              0   1    2   3   4  5  6   7    8
// const prices = [12, 45, 67, 23, 67, 9, 23, 21, 67]

// let max = prices[0]
// for (let i = 1; i < prices.length; i++) {
//   if (prices[i] > max) max = prices[i]
// }
// document.write(`max : ${max} <br>`)

// let count = 0
// for (let i = 0; i < prices.length; i++) {
//   if (prices[i] === max) count++
// }
// document.write(`count : ${count}`)

//==============================================
//Вартості товарів вводяться. Знайти суму
// //--- спитались скільки буде елементів масиву (скільки цін)

// //--- введення масиву

//==============================================
//         0  1  2  3  4   5  6  7  8   9 /// length =10
// let arr = [2, 1, 4, 2, 4, 6, 2, 6, 7, 78]

//==============================================

// //         0  1  2  3  4   5   6   7    8
// let prices = [2, 1, 4, 5, 12, 23, 45, 213, 12] // prices.length = 9

//==============================================
// Задача. Дано розміри доходу магазину за кожен місяць протягом року. Знайти:
//             0  1  2  3  4   5   6   7    8   9   10  11
// let profits = [2, 1, 4, 5, 12, 23, 45, 213, 12, 23, 45, 213]
// // 1) загальний дохід за рік (1-12)
// 2) загальний дохід за 1-ше півріччя (1-6)
// 1) загальний дохід за рік (0-5)

// 3) загальний дохід за 2-ге півріччя (7-12)

// 4) загальний дохід за 2-гий квартал (4-6)
// 5) загальний дохід за 2-гий і 3-тій квартал (4-9)
// //---- функція для генерування чисел у вказаному діапазоні ----
// function generateNumbers(usersNumbersLength, minNumber, maxNumber) {
//   let arr = []
//   for (let i = 0; i < usersNumbersLength; i++) {
//     let num =
//       minNumber + Math.floor(Math.random() * (maxNumber - minNumber + 1))
//     arr.push(num)
//   }
//   return arr
// }

//========================================================

//--- ФУНКЦІЯ ДЛЯ ВВЕДЕННЯ МАСИВУ (ВКАЗУЄМО КІЛЬКІСТЬ ПОТІРБНИХ ЕЛЕМЕНТІВ)

//userLength - кількість потрібних елементів
//prefixMessage - повідомлення для користувача при введенні одного елемента
// function inputArray(userLength, prefixMessage) {

// }

// let income = inputArray(12, 'Введіть прибуток за місяць з номером')
// document.write(income)

// //--- Функція для знаходження суми елементів де номери змінюються від startMonthNumber  до endMonthNumber
// function getIncomeSum(incomesList, startMonthNumber, endMonthNumber) {

// }
// //---------------------------
// //Вводимо елементи масиву
// const incomesList = inputArray(12)
// //Знаходимо результат
// // 1) загальний дохід за рік (1-12)
// const sumYear = getIncomeSum(incomesList, 1, 12)
// document.write(sumYear)
// // 2) загальний дохід за 1-ше півріччя (1-6)
// const sum_1_6 = getIncomeSum(incomesList, 1, 6)
// document.write(sum_1_6)
// // 3) загальний дохід за 2-ге півріччя (7-12)
// const sum_7_12 = getIncomeSum(incomesList, 7, 12)
// document.write(sum_7_12)
// // 4) загальний дохід за 2-гий квартал (4-6)
// // 5) загальний дохід за 2-гий і 3-тій квартал (4-9)

//==============================================

// //==============================================
// //Знайти суму цін товарів, які більші за 100. Кількість та ціни вводяться з клавіатури
// //            0  1  2  3  4   5   6   7    8
// let prices = [2, 1, 4, 5, 12, 23, 45, 213, 12]

// let sum = 0
// for (let i = 0; i < prices.length; i++) {
//   if (prices[i] > 100) sum += prices[i]
// }

//==============================================
//Знайти суму цін товарів, які більші за 100. Кількість та ціни вводяться з клавіатури
//--- функція для введення масиву з клавіатури
// function inputArray(length: number): number[] {
//   let arr: number[] = []
//   for (let i = 0; i < length; i++) {
//     const num = parseInt(prompt(`num ${i}= `, '3')!)
//     arr.push(num)
//   }
//   return arr
// }
// // ---- функція для занходження суми цін, які більші за 100
// function getSummGr100(pricesList: number[]): number {
//   let sum = 0
//   for (let i = 0; i < pricesList.length; i++) {
//     if (pricesList[i] > 100) sum += pricesList[i]
//   }
//   return sum
// }
// // -----
// // вводимо кількість цін
// const pricesNumber = parseInt(prompt(`Кількість цін`, '3')!)
// // вводимо масив цін
// let prices = inputArray(pricesNumber)
// //знайдемо суму>100
// let sum100 = getSummGr100(prices)
// //виведемо суму
// document.write(`sum100 : ${sum100}`)

// //========================  arguments  ======================
// function printNumbers() {
//   document.write('<ul>')
//   for (let i = 0; i < arguments.length; i++) {
//     document.write(`<li> ${arguments[i]} </li>`)
//   }
//   document.write('</ul>')
// }

// printNumbers(11, 4, 3, 23, 12)
// // //=========================   REST  =====================
// function printNumbers(...numbers: number[]) {
//   document.write('<ul>')
//   for (let i = 0; i < numbers.length; i++) {
//     document.write(`<li> ${arguments[i]} </li>`)
//   }
//   document.write('</ul>')
// }

// printNumbers(11, 4, 3, 23, 12)

//==============================================
//Дано вартості товарів. Для тих, які більші за 1000 від ціни відняти 200.

//==============================================
//       Задача. Створити функцію, яка приймає рік виходу на пенсію, та довільну
// кількість значень років працівників. Визначити кількість пенсіонерів.
//функція, яка підраховує кількість пенсіонерів
// function getPensionersNumber(
//   pensionAge: number,
//   ...workersAges: number[]
// ): number {
//   let count = 0
//   for (let i = 0; i < workersAges.length; i++) {
//     if (workersAges[i] > pensionAge) count++
//   }
//   return count
// }

// let count = getPensionersNumber(65, 21, 32, 54, 24, 89, 67, 78)
// document.write(`Кількість пенсіонерів: ${count}`)
//========================================================

//========================================================
//Дано покази температур. Підрахувати кількість показників у заданому діапазоні
// //Знайдемо кількість показів між 10 і 15 градусів
function getTemperaturesNumberInRange(
  minTemp: number,
  maxTemp: number,
  ...tempList: number[]
): number {
  let count = 0
  for (let i = 0; i < tempList.length; i++) {
    if (tempList[i] >= minTemp && tempList[i] < maxTemp) count++
  }
  return count
}

let tempCount = getTemperaturesNumberInRange(
  10,
  15,
  5,
  21,
  11,
  12,
  14,
  16,
  21,
  23,
  32,
)
document.write(`Count = ${tempCount}`)
//==============================================================
// Дано покази температур (довільна кількість). Розробити функцію, яка дозволить знайти середнє значення для додатних показів температури.
//=================================================
//Вводимо вагу вказаної кількості сумок на митниці. Знайти загальну вагу сумок, які важчі за 100

//==============================================
//---- Дано випадковим чином (-100 - +100) згенерований масив. Від"ємні елементи замінити на 0

//---------------
// //Створити функцію, яка б дозволила знаходити суму довільної кількості чисел крім перших двох

//Створити функцію, яка б дозволила знаходити суму довільної кількості чисел, які більші за останнє число

//==================================
//Задача. Створити функцію, яка приймає рік виходу на пенсію, та довільну
// кількість значень років працівників. Визначити кількість пенсіонерів.

//===================================================
//Згенерувати випадковим чином числа (0-100). Знайти суму парних
