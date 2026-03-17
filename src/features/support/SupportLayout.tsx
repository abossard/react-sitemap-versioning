import type { ReactNode } from 'react';

export function SupportLayout({ children }: { children?: ReactNode }) {
  return <div className="support-layout">{children}</div>;
}
