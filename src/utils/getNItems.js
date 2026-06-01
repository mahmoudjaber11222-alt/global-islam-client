export default function getFirstNItems(number, list) {
  if (!Array.isArray(list)) {
    throw new Error("'list' should be an array ");
  }
  // if (list.length < number)
  //   throw new Error("'number' can't be less than list size !");

  const filteredList = list.filter((item, i) => i < number);
  return filteredList;
}
