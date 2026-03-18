import type { ReactNode } from 'react';

interface CompositionLayoutProps {
  children?: ReactNode;
}

export function CompositionLayout({ children }: CompositionLayoutProps) {
  return <div className="composition-layout">{children}</div>;
}
