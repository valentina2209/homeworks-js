/**  Дано масив імен учнів. З’ясувати скільки разів зустрічається ім’я «Іван». */

/** Масив імен */
const studentNames: string[] = ['Олена','Іван','Максим','Софія','Іван','Артем','Дарина','Іван','Вікторія',]

/** Функція яка перебирає масив і шукає потрібне ім'я */
function getCountStudentName(names: string[], targetName: string): number {
    let count = 0;

    for (let i = 0; i < names.length; i++) {
        if (names[i] === targetName)
            count++;
    }
    return count;
}

const ivanCount = getCountStudentName(studentNames, 'Іван');
/** Вивід результатів */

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
        Ім'я 'Іван' зустрічається: <strong>${ivanCount}</strong> раз(и).
    </p>
    `)