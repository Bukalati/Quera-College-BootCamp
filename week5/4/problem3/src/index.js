function filterByTerm(inputArr, searchTerm) {
  //your code here...
  if (searchTerm === undefined) {
    throw new Error("searchTerm cannot be empty at filterByTerm");
  }
  if (inputArr === undefined) {
    throw new Error("inputArr cannot be empty");
  }

  const searching = searchTerm.toLowerCase();

  const filteringnum = inputArr.filter((item) => {
    const itemLower = item.url.toLowerCase();
    return itemLower.includes(searching);
  });
  return filteringnum;
}

module.exports = filterByTerm;
