const nextFrame = () => new Promise(requestAnimationFrame);

async function decodedSource(image: HTMLImageElement) {
  const source = image.currentSrc;
  try {
    await image.decode();
    return image.currentSrc;
  } catch (error) {
    // Rotation can cancel a responsive request. WebP failures also reject
    // before onError has had a chance to switch to the original.
    await nextFrame();
    if (image.isConnected && image.complete && image.currentSrc === source) {
      if (!image.srcset) throw error;
      image.removeAttribute("srcset");
    }
    return null;
  }
}

// The first view waits for the photos it shows. Lazy photos further down
// and hidden preloads arrive on their own.
function shownFirst(image: HTMLImageElement) {
  if (image.closest("[hidden]")) return false;
  return (
    image.loading !== "lazy" ||
    image.getBoundingClientRect().top < window.innerHeight
  );
}

export async function pageAssetsReady(root: HTMLElement) {
  const images = Array.from(root.querySelectorAll("img")).filter(shownFirst);
  let decoded: (string | null)[];
  do {
    await nextFrame();
    decoded = await Promise.all(images.map(decodedSource));
    await document.fonts.ready;
  } while (
    images.some(
      (image, i) =>
        image.isConnected &&
        (!image.complete ||
          !image.naturalWidth ||
          image.currentSrc !== decoded[i])
    )
  );
}
