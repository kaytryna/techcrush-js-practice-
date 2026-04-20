students = [{name: "Katherine", score: 100}, {name: "Ifeoluwa", score: 90}, {name: "Alice", score: 85}, {name: "John", score: 92}, {name: "Jane", score: 95}];

function gradeScore(score) {
    if (score >= 70 && score <= 100) return 'A';
    if (score >= 60 && score < 70) return 'B';
    if (score >= 50 && score < 60) return 'C';
    if (score >= 40 && score < 50) return 'D';
    if (score >= 0 && score < 40) return 'F';
}

function summarizeStudent(students) {
    return students.map(student => 
        `${student.name} scored ${student.score} — Grade: ${gradeScore(student.score)}`
    );
}

console.log(summarizeStudent(students));