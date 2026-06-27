function doubleSort(...numbers) {
  // Todo ...
  const sorted = [...numbers].sort((a, b) => a - b);
  const reversed = [...numbers].sort((a, b) => b - a);
  return (obj = {
    ascending: sorted,
    descending: reversed,
  });
}

module.exports = doubleSort;
