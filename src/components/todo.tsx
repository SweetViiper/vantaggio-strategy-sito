import type { ReactNode } from "react";

/** A visible gap: information only the agency can give. None may be left when the page goes live. */
export function Todo({ children }: { children: ReactNode }) {
  return <mark className="vg-todo">[DA COMPLETARE: {children}]</mark>;
}
