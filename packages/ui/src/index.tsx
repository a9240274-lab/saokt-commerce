import type { ReactNode } from "react";

export function StoreShell({ name, children }: { name: string; children: ReactNode }) {
  return <div className="store-shell"><header className="store-header"><span>{name}</span></header><main className="store-main">{children}</main></div>;
}
