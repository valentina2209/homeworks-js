/**Дано масив, який містить оцінки з К предметів. Знайти середній бал і з’ясувати до якої категорії він відноситься 
 * (відмінник,
 * двійочник (має хоча би одну двійку), 
 * хорошист (оцінки добре і відмінно), 
 * трійочник(є хоча би одна трійка)).
*/

//Функція для прийому масиву оцінок та повертає середнє арифметичне

function getAverage(grades: number[]): number {
    let sum = 0

    for (let i = 0; i < grades.length; i++) {
        sum += grades[i];
    }

    return sum / grades.length;
}

//Функція приймає масив оцінок і визначає категорію успішності за найгіршою оцінкою

function getCategory(grades: number[]): string {
    let minGrade = grades[0];

    for (let i = 1; i < grades.length; i++) {
        if (grades[i] < minGrade) {
            minGrade = grades[i]
        }
    }

    switch (minGrade) {
        case 2:
            return 'Двійочник';
        case 3:
            return 'Трійочник';
        case 4:
            return 'Хорошист';
        case 5:
            return 'Відмінник';
        default:
   
        return 'Некоректна оцінка'
    }
}

const count = parseInt(prompt('Скільки предметів?')!)
const grades: number[] = [];

for (let i = 1; i <= count; i++) {
    const grade = parseInt(prompt(`Оцінка ${i} (2–5):`)!)
    grades.push(grade)
}

const average = getAverage(grades)
const category = getCategory(grades)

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
    Середній бал: <strong>${average.toFixed(2)}</strong><br>
    Категорія: <strong>${category}</strong>
  </p>
`);