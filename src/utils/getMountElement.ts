export type DialogMount = "photo" | "video-modal" | "modal-reference";
type MountId = "root" | "loading" | DialogMount;

export function getMountElement(id: MountId) {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Missing mount element #${id}`);
  }
  return element;
}
