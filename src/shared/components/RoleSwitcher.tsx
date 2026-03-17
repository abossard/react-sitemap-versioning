import { useAppStore } from '@core/store/app-store';
import type { UserRole } from '@core/sitemap/types';

const ROLES: { value: UserRole; label: string }[] = [
  { value: 'user', label: '👤 Normal User' },
  { value: 'developer', label: '👩‍💻 Developer' },
  { value: 'admin', label: '🔑 Admin' },
];

export function RoleSwitcher() {
  const currentRole = useAppStore((s) => s.user.role);
  const setRole = useAppStore((s) => s.setRole);

  return (
    <div className="role-switcher">
      <label className="role-switcher__label">View as:</label>
      <select
        className="role-switcher__select"
        value={currentRole}
        onChange={(e) => setRole(e.target.value as UserRole)}
      >
        {ROLES.map((r) => (
          <option key={r.value} value={r.value}>
            {r.label}
          </option>
        ))}
      </select>
    </div>
  );
}
