import React from 'react';

interface AnalyticsLayoutProps {
  children?: React.ReactNode;
}

export function AnalyticsLayout({ children }: AnalyticsLayoutProps) {
  return <div className="analytics-layout">{children}</div>;
}
