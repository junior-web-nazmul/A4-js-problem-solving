function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  const fine = (fare * 20) / 100;
  const extraCharge = 30;
  const result = fare + fine + extraCharge;
  return result;
}
console.log(totalFine(-0));
