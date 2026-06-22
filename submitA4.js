function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  const fine = (fare * 20) / 100;
  const extraCharge = 30;
  const result = fare + fine + extraCharge;
  return result;
}

function onlyCharacter(str) {
  let result = "";
  if (typeof str !== "string") {
    return "Invalid";
  }
  for (const char of str) {
    if (char !== " ") {
      result += char;
    }
  }
  return result.toUpperCase();
}

function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  const totalFoul1 = player1.foul + player1.cardY + player1.cardR;
  const totalFoul2 = player2.foul + player2.cardY + player2.cardR;
  if (totalFoul1 === totalFoul2) {
    return "Tie";
  } else if (totalFoul1 < totalFoul2) {
    return player1.name;
  }
  return player2.name;
}

function isSame(arr1, arr2) {
  if (Array.isArray(arr1) !== true || Array.isArray(arr2) !== true) {
    return "Invalid";
  } else if (arr1.length !== arr2.length) {
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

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
