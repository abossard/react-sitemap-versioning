import React from 'react';

interface DevToolsLayoutProps {
  children?: React.ReactNode;
}

export function DevToolsLayout({ children }: DevToolsLayoutProps) {
  return <div className="dev-tools-layout">{children}</div>;
}
