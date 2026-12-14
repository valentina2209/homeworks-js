/** Дано послідовність оцінок учня. Підрахувати кількість: 
 * 1. кількість двійок
 * 2. кількість хороших оцінок (добре, відмінно); 
 * 3. кількість оцінок, які нижче середнього. 
 */

function readGrades(): number[] {
    const count = parseInt(prompt('Скільки оцінок у послідовності?')!);
    const points: number[] = [];

    for (let i = 1; i <= count; i++) {
        const point = parseInt(prompt(`Оцінка ${i} (2–5):`)!)
        points.push(point);
    }

    return points;
}

function getMedium(marks: number[]): number {
    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    return sum / marks.length;
}

function countTwos(marks: number[]): number {
    let count = 0;

    for (let i = 0; i < marks.length; i++) {
        if (marks[i] === 2) {
            count++
        }
    }

    return count;
}

function countGoodAndExcellent(marks: number[]): number {
    let count = 0;

    for (let i = 0; i < marks.length; i++) {
        if (marks[i] === 4 || marks[i] === 5) {
            count++
        }
    }

    return count;
}

function countBelowAverage(marks: number[], average: number): number {
    let count = 0;

    for (let i = 0; i < marks.length; i++) {
        if (marks[i] < average) {
            count++
        }
    }

    return count;
}

const points = readGrades();
const averageGrade = getMedium(points);
const twosCount = countTwos(points);
const goodCount = countGoodAndExcellent(points);
const belowAverageCount = countBelowAverage(points, averageGrade);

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
        Оцінки: <strong>${points.join(', ')}</strong><br>
        Середній бал: <strong>${averageGrade.toFixed(2)}</strong><br>
        1. Кількість двійок: <strong>${twosCount}</strong><br>
        2. Кількість хороших оцінок (добре, відмінно): <strong>${goodCount}</strong><br>
        3. Кількість оцінок нижче середнього: <strong>${belowAverageCount}</strong>
    </p>
`);