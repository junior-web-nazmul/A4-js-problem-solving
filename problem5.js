function resultReport(marks) {
  if (Array.isArray(marks) !== true) {
    return "Invalid";
  }
  const totalSubject = marks.length;
  let totalMarks = 0;
  let pass = 0;
  let fail = 0;
  for (const num of marks) {
    totalMarks += num;
    if (num >= 40) {
      pass++;
    } else {
      fail++;
    }
  }
  let finalScore = 0;
  if (marks.length > 0) {
    finalScore = Math.round(totalMarks / totalSubject);
  }

  const result = {
    finalScore: finalScore,
    pass: pass,
    fail: fail,
  };
  return result;
}

console.log(resultReport([]));

// let arr = [20, 12, 30, 67, 8, 90];
// let max1 = arr[0];
// max2 = arr[1];
// for (const element of arr) {
//   if (max1 > max2) {
//     max1 = element;
//   } else if (max1 < max2) {
//     max2 = element;
//   }
// }
// console.log(max1.max2);
