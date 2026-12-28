import type { ReactNode } from "react";

export function ExternalLink({
  href,
  children,
  sponsored = false,
}: {
  href: string;
  children: ReactNode;
  sponsored?: boolean;
}) {
  return (
    <a href={href} target="_blank" rel={sponsored ? "sponsored nofollow noopener" : "nofollow noopener"}>
      {children}
      <span className="vh"> (opens in a new tab)</span>
    </a>
  );
}
