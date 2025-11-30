const getGrade = marks => 
{
    if (marks >= 90) 
        return 'A+';
    else if (marks >= 80) 
        return 'A';
    else if (marks >= 70) 
        return 'B+';
    else if (marks >= 60)
        return 'B';
    else if (marks >= 50)
        return 'C';
    else if (marks >= 40)
        return 'D';
    else
        return 'F';
};

console.log('Grade for 95 marks: ' + getGrade(95));
console.log('Grade for 67 marks: ' + getGrade(67));
console.log('Grade for 42 marks: ' + getGrade(42));
console.log('Grade for 30 marks: ' + getGrade(30));
