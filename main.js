// при выполнении задания я использовал нейросеть grok, простите, я пересмотрел урок два раза и разобрал части кода

//задание 1:


// let number = prompt("Введите кол-во бананов");

// for (let i = 1; i <= number; i++) {
//     if (i == 1) {
//         console.log("1 banana");
//     } else {
//         console.log(i + " bananas");
//     }
// }



//задание 2: 

// let number = prompt ('Ввелите число');
// let sum = 0;

// for (let i  = 1; i < number; i++) {
//     if (i % 2 == 0) {
//         sum = sum + i;
//     }
// }
// console.log('Сумма чётных чисел ' + sum);



//задание 3

let number = prompt("Введите число");
let degree = prompt("Введите степень:");

let result = 1;

for (let i = 0; i < degree; i++) {
    result = result * number;
}

alert(result);