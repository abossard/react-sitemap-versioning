import { useState } from 'react';
import './SettingsNotifications.css';

interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  slack: boolean;
}

interface NotificationOption {
  key: keyof NotificationPreferences;
  label: string;
  description: string;
}

const notificationOptions: NotificationOption[] = [
  {
    key: 'email',
    label: 'Email Notifications',
    description: 'Receive email alerts for important events and updates',
  },
  {
    key: 'sms',
    label: 'SMS Notifications',
    description: 'Get critical alerts via SMS text message',
  },
  {
    key: 'push',
    label: 'Push Notifications',
    description: 'Receive browser and mobile app push notifications',
  },
  {
    key: 'slack',
    label: 'Slack Integration',
    description: 'Send notifications to your Slack workspace',
  },
];

export function SettingsNotifications() {
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    email: true,
    sms: false,
    push: true,
    slack: true,
  });

  const handleToggle = (key: keyof NotificationPreferences) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    console.log('Notification preferences saved:', preferences);
  };

  return (
    <div className="settings-notifications">
      <div className="settings-notifications__header">
        <h1>Notification Settings</h1>
        <p>Manage how and when you receive notifications</p>
      </div>

      <div className="notification-preferences">
        {notificationOptions.map((option) => (
          <div key={option.key} className="notification-item">
            <div className="notification-item__content">
              <div className="notification-item__label">{option.label}</div>
              <div className="notification-item__description">{option.description}</div>
            </div>
            <div className="toggle-switch">
              <input
                type="checkbox"
                id={`notify-${option.key}`}
                className="toggle-switch__input"
                checked={preferences[option.key]}
                onChange={() => handleToggle(option.key)}
              />
              <label htmlFor={`notify-${option.key}`} className="toggle-switch__label">
                <span className="toggle-switch__slider" />
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="notification-actions">
        <button className="btn btn--primary" onClick={handleSave}>
          Save Preferences
        </button>
      </div>
    </div>
  );
}
