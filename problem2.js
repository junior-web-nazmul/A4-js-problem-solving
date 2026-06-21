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

console.log(onlyCharacter("Serv er : : Do wn"));
