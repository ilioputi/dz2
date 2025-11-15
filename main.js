'use strict'
function getPassingStudents(studentsList, passingScore) {
  return studentsList.filter(student => student.score > passingScore);
}

// пример использования:
const students = [
  { name: "Иван", score: 120 },
  { name: "Мария", score: 95 },
  { name: "Алексей", score: 150 },
  { name: "Светлана", score: 80 },
  { name: "Дмитрий", score: 101 }
];

const passingScore = 100;
const passingStudents = getPassingStudents(students, passingScore);
console.log(passingStudents);
return studentsList.filter(student => student.score >= passingScore);