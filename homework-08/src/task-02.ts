/**
 * Дано масив, який зберігає кількість відвідувачів магазину протягом
 * тижня. Вивести на екран: номери днів, 
 * протягом яких кількість відвідувачів була меншою за 20; 
 * номери днів, коли кількість відвідувачів була мінімальною; 
 * номери днів, коли кількість відвідувачів була максимальною; 
 * загальну кількість клієнтів у робочі дні 
 * та окремо загальну кількість днів на вихідних.
 */


/** Отримуємо кількість відвідувачів за кожен день із 7 днів у вигляді масиву */
function readWeeklyVisitors(): number[] {
    const daysCount = 7;
    const visitors: number[] = [];

    for (let i = 1; i <= daysCount; i++) {
        const count = parseInt(prompt(`Кількість відвідувачів у ${i}-й день:`)!);
        visitors.push(count);
    }

    return visitors;
}

/** Повертає масив номерів днів , де відвідувачів було менше ніж 20 */
function getDaysWithLessThan20(array: number[]): number[] {
    const days: number[] = [];
    
    for (let i = 0; i < array.length; i++) {
        if (array[i] < 20) {
            days.push(i+1)
        }
    }

    return days;
}
/** Повертаж масив номерів днів з мінімальною кількістю відвідувачів */
function getMinVisitorsDays(array: number[]): number[] {
    let minValue = array[0];
    let days: number[] = [1];

    for (let i = 1; i < array.length; i++) {
        if (array[i] < minValue) {
            minValue = array[i];
            days = [i + 1];
        } else if (array[i] === minValue) {
            days.push(i + 1);
        }
    }

    return days;
}
/** Повертає масив номерів днів з максимальною кількістю відвідувачів */
function getMaxVisitorsDays(array: number[]): number[] {
    let maxValue = array[0];
    let days: number[] = [1];

    for (let i = 1; i < array.length; i++) {
        if (array[i] > maxValue) {
            maxValue = array[i];
            days = [i + 1];
        } else if (array[i] === maxValue) {
            days.push(i + 1);
        }
    }

    return days;
}

/** Рахує суму відвідувачів у робочі дні */
function getWorkDaysVisitorsTotal(array: number[]): number {
    let total = 0;
    for (let i = 0; i < 5; i++) {
        total += array[i];
    }

    return total;
}
/** Рахує суму відвідувачів у вихідні дні */
function getWeekendVisitorsTotal(array: number[]): number {
    let total = 0;
    for (let i = 5; i < array.length; i++) {
        total += array[i];
    }

    return total;
}

const visitors = readWeeklyVisitors();
const lessThan20Days = getDaysWithLessThan20(visitors);
const minDays = getMinVisitorsDays(visitors);
const maxDays = getMaxVisitorsDays(visitors);
const workDaysTotal = getWorkDaysVisitorsTotal(visitors);
const weekendTotal = getWeekendVisitorsTotal(visitors);

document.write(`
    <style>
        .result-text {
            margin-top: 16px;
            padding: 16px 20px;
            line-height: 1.75;
            font-size: 15px;
            color: #e2e8f0;
            background: rgba(15, 23, 42, 0.72);
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-left: 3px solid #60a5fa;
            border-radius: 10px;
        }

        .result-text strong {
            color: #93c5fd;
            font-weight: 600;
        }
    </style>
  <p class="result-text">
    Відвідуваність по днях: <strong>${visitors.join(', ')}</strong><br>
    Дні з кількістю відвідувачів менше 20: <strong>${lessThan20Days.join(', ') || 'немає'}</strong><br>
    Дні з мінімальною кількістю відвідувачів: <strong>${minDays.join(', ')}</strong><br>
    Дні з максимальною кількістю відвідувачів: <strong>${maxDays.join(', ')}</strong><br>
    Відвідувачів у робочі дні (1–5): <strong>${workDaysTotal}</strong><br>
    Відвідувачів у вихідні дні (6–7): <strong>${weekendTotal}</strong>
  </p>
`);