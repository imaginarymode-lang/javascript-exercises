const factorial = function (n) {
  if (typeof n !== "number" || !Number.isInteger(n) || n < 0) return;
  else if (n === 0) return 1;
  else return n * factorial(n - 1);
};

// Do not edit below this line
module.exports = factorial;
