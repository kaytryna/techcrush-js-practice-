function gradeScore(score){ 
    if (score >= 70 && score <= 100) return 'A';
    if (score >= 60 && score < 70) return 'B';
    if (score >= 50 && score < 60) return 'C';
    if (score >= 40 && score < 50) return 'D';
    if (score >= 0 && score < 40) return 'F';
}

console.log(gradeScore(85));
console.log(gradeScore(62));
console.log(gradeScore(45));        
console.log(gradeScore(30));