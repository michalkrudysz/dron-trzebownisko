// Vite places this function in the initial HTML. Keep it self-contained
// so the loader does not have to wait for the application bundle.
export function prepareLoadingScreen() {
  document.documentElement.toggleAttribute(
    "data-home",
    location.pathname === "/"
  );
  document
    .querySelector("#loading [data-years]")
    ?.append(`–${new Date().getFullYear()}`);
  try {
    if (localStorage.getItem("language") === "EN")
      document.documentElement.lang = "en";
  } catch {
    // The HTML defaults to Polish when storage is unavailable.
  }
}
