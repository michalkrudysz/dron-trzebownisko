export function setPageMetadata(title: string, description = title) {
  document.title = `${title} – Dron Trzebownisko`;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", description);
}
