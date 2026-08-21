"use client";

import { useEffect, useState, type ReactNode } from "react";

type CheckoutLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

function withCurrentSearch(url: string) {
  const search = window.location.search.replace("?", "");
  if (!search) return url;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}${search}`;
}

export default function CheckoutLink({
  href,
  className,
  children,
}: CheckoutLinkProps) {
  const [url, setUrl] = useState(href);

  useEffect(() => {
    setUrl(withCurrentSearch(href));
  }, [href]);

  return (
    <a className={className} href={url}>
      {children}
    </a>
  );
}
