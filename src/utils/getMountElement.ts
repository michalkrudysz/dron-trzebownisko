type MountId = "root" | "loading" | "photo" | "video-modal" | "modal-reference";

export function getMountElement(id: MountId) {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Missing mount element #${id}`);
  }
  return element;
}
