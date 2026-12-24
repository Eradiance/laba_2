
const { grades } = require("./data.js");
const { calculateAverage } = require("./calculateAverage.js");
const { findTopStudent } = require("./findTopStudent.js");
const { filterFailed } = require("./filterFailed.js");
const { addLetterGrade } = require("./addLetterGrade.js");

console.log("=== Анализ успеваемости ===");

console.log("Средний балл группы:", calculateAverage(grades));

console.log("Лучший студент:", findTopStudent(grades));

console.log("Список должников:", filterFailed(grades, 60));

console.log("Итоговый массив с буквенными оценками:");
console.log(addLetterGrade(grades));
