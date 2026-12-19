export default async function cacheImages(srcArray: readonly string[]) {
  const promises = srcArray.map(
    (src) =>
      new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Problem z ładowaniem obrazka"));
      })
  );

  await Promise.all(promises);
  return new Promise<void>((resolve) => setTimeout(resolve, 100));
}
