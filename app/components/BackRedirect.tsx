"use client";

import { useEffect } from "react";

export default function BackRedirect({ url }: { url: string }) {
  useEffect(() => {
    const search = window.location.search.replace("?", "");
    const separator = url.indexOf("?") > 0 ? "&" : "?";
    const target = search ? `${url.trim()}${separator}${search}` : url.trim();

    window.history.pushState({}, "", window.location.href);
    window.history.pushState({}, "", window.location.href);
    window.history.pushState({}, "", window.location.href);

    const handlePopState = () => {
      window.setTimeout(() => {
        window.location.href = target;
      }, 1);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [url]);

  return null;
}
