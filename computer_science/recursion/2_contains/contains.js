const contains = function (object, searchValue) {
  for (const value of Object.values(object)) {
    if (
      value === searchValue ||
      (Number.isNaN(value) && Number.isNaN(searchValue))
    ) {
      return true;
    }

    if (typeof value === "object" && value !== null) {
      if (contains(value, searchValue)) {
        return true;
      }
    }
  }

  return false;
};

// Do not edit below this line
module.exports = contains;
