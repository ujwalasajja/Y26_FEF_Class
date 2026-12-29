 let students = [
    { id: 1, name: "John", age: 20, grade: "A" },
    { id: 2, name: "Jane", age: 22, grade: "B" },
    { id: 3, name: "Mike", age: 21, grade: "C" },
    { id: 4, name: "Sarah", age: 23, grade: "A" }
];

console.log("------ALL STUDENT DETAILS------");

students.forEach(student => {
    console.log(student.id, student.name, student.age, student.grade);
});

console.log("\n------PASSED STUDENTS------");
console.log(passedStudents);