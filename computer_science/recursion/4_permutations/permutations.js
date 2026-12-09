const permutations = function (arr) {
  if (arr.length === 0) return [[]];
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    const subPerms = permutations(rest);
    for (const subPerm of subPerms) {
      result.push([item, ...subPerm]);
    }
  }
  return result;
};

// Do not edit below this line
module.exports = permutations;
