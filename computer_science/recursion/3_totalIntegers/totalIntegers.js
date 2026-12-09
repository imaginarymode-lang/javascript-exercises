const totalIntegers = function (input) {
  if (typeof input !== "object" || input === null) {
    return undefined;
  }

  let total = 0;
  const items = Array.isArray(input) ? input : Object.values(input);

  for (const item of items) {
    if (Number.isInteger(item)) {
      total += 1;
    } else if (typeof item === "object" && item !== null) {
      total += totalIntegers(item);
    }
  }

  return total;
};

// Do not edit below this line
module.exports = totalIntegers;
