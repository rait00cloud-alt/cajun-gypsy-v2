import { useState, useEffect } from "react";

export const usePathname = (initialPath: string = "/") => {
  const [pathname, setPathname] = useState(initialPath);

  useEffect(() => {
    const checkPath = () => setPathname(window.location.pathname);
    checkPath();
    window.addEventListener("popstate", checkPath);
    return () => window.removeEventListener("popstate", checkPath);
  }, []);

  return pathname;
};