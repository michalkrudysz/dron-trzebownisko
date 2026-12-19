export const getRandomIndexes = (length: number, count: number) => {
  if (count > length) {
    throw new RangeError("Cannot pick more unique indexes than items");
  }

  const indexes = new Set<number>();
  while (indexes.size < count) {
    const index = Math.floor(Math.random() * length);
    indexes.add(index);
  }
  return Array.from(indexes);
};
