export function getMountElement(id: "root") {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Missing mount element #${id}`);
  }
  return element;
}
