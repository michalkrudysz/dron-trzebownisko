import { useOutletContext } from "react-router-dom";

export type PageStatus = "loading" | "menu" | "ready";

export function usePageStatus() {
  const status = useOutletContext();
  if (status === "loading" || status === "menu" || status === "ready")
    return status;
  throw new Error("Missing page status");
}
