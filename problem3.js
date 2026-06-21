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

console.log(
  bestTeam(
    { name: "Germany", foul: 10, cardY: 1, cardR: 1 },
    { name: "France", foul: 10, cardY: 2, cardR: 1 },
  ),
);
