function calculateResult(name, rollNo, rawEnglish, rawMath, rawScience, rawSocial, rawComputer) {
    var eng = Number(rawEnglish);
    var math = Number(rawMath);
    var sci = Number(rawScience);
    var soc = Number(rawSocial);
    var comp = Number(rawComputer);
    var subjectMarks = [eng, math, sci, soc, comp];
    var total = 0;
    var hasSubjectFailure = false;
    for (var i = 0; i < 5; i++) {
        total += subjectMarks[i];
        if (subjectMarks[i] < 35) {
            hasSubjectFailure = true;
        }
    }
    var tempAverage = total / 5;
    var isPass = (tempAverage >= 50 && !hasSubjectFailure);
    var averageText = 'N/A';
    var gradeText = 'N/A';
    var gradeClass = '';
    if (isPass) {
        averageText = tempAverage.toFixed(2) + '%';
        if (tempAverage >= 90 && tempAverage <= 100) {
            gradeText = 'A+';
            gradeClass = 'grade-A-plus';
        } else if (tempAverage >= 80 && tempAverage < 90) {
            gradeText = 'A';
            gradeClass = 'grade-A';
        } else if (tempAverage >= 70 && tempAverage < 80) {
            gradeText = 'B';
            gradeClass = 'grade-B';
        } else if (tempAverage >= 60 && tempAverage < 70) {
            gradeText = 'C';
            gradeClass = 'grade-C';
        } else {
            gradeText = 'D';
            gradeClass = 'grade-D';
        }
    }
    resName.innerHTML = name;
    resRoll.innerHTML = rollNo;
    resTotal.innerHTML = total;
    resAverage.innerHTML = averageText;
    resGrade.innerHTML = gradeText;
    if (isPass) {
        resGrade.className = 'grade-badge ' + gradeClass;
        resResult.innerHTML = 'PASS';
        resResult.className = 'status-badge pass';
    } else {
        resGrade.className = '';
        resResult.innerHTML = 'FAIL';
        resResult.className = 'status-badge fail';
    }
    resultPlaceholder.className = 'result-placeholder hidden';
    resultDisplay.className = 'result-display';
}
function clearForm() {
    resName.innerHTML = '';
    resRoll.innerHTML = '';
    resTotal.innerHTML = '';
    resAverage.innerHTML = '';
    resGrade.innerHTML = '';
    resGrade.className = '';
    resResult.innerHTML = '';
    resResult.className = 'status-badge';
    resultDisplay.className = 'result-display hidden';
    resultPlaceholder.className = 'result-placeholder';
}
