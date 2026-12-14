/**  Дано послідовність платіжок протягом року. Знайти сумарну кількість грошей за: 
 * за весь рік; 
 * у першій половині року; 
 * у другій половині року; 
 * за літо; 
 * за ІІ квартал; 
 * за парні місяці (з парними номерами); 
 * за місяці, які є початковими у сезоні (весна, літо, осінь, зима). 
 */


// Масив платіжок за 12 місяців

const payments: number[] = [1100, 1235, 1158, 250, 850, 986, 1236, 7895, 256, 1256, 1236, 1236,];

// Рахує суму платіжок за весь період
function sumRange(array: number[], startIndex: number, endIndex: number): number {
    let sum = 0;

    for (let i = startIndex; i <= endIndex; i++) {
        sum += array[i];
    }

    return sum;   
}

// Рахує суму платіжок за місяці з парними номерами
function sumEvenMonth(array: number[]): number {
    let sum = 0;
    
    for (let i = 1; i < array.length; i += 2) {
        sum += array[i];
    }

    return sum;
}

// Рахує суму платіжок за початкові місяці сезонів
function sumSeasonStartMonths(array: number[]): number {
    let sum = 0;
    
    for (let i = 2; i < array.length; i += 3) {
        sum += array[i];
    }

    return sum;
}

const totalYear = sumRange(payments, 0, 11);
const firstHalfYear = sumRange(payments, 0, 5);
const secondHalfYear = sumRange(payments, 6, 11);
const summerTotal = sumRange(payments, 5, 7);
const secondQuartet = sumRange(payments, 3, 5);

const evenMonthsTotal = sumEvenMonth(payments);
const seasonStartTotal = sumSeasonStartMonths(payments);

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
        За весь рік: <strong>${totalYear}</strong><br>
        У першій половині року:  <strong>${firstHalfYear}</strong><br>
        У другій половині року:  <strong>${secondHalfYear}</strong> <br>
        За літо:  <strong>${summerTotal}</strong><br>
        За ІІ квартал:  <strong>${secondQuartet}</strong><br>
        За парні місяці (з парними номерами):  <strong>${evenMonthsTotal}</strong> <br>
        За місяці, які є початковими у сезоні (весна, літо, осінь, зима):  <strong>${seasonStartTotal}</strong><br>
    </p>
`)


