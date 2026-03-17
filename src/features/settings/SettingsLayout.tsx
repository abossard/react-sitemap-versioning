import React from 'react';

interface SettingsLayoutProps {
  children?: React.ReactNode;
}

export function SettingsLayout({ children }: SettingsLayoutProps) {
  return <div className="settings-layout">{children}</div>;
}
