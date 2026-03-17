import React, { useState } from 'react';
import './SettingsGeneral.css';

interface FormState {
  companyName: string;
  language: string;
  timezone: string;
  theme: 'light' | 'dark';
  dateFormat: string;
}

export function SettingsGeneral() {
  const [formState, setFormState] = useState<FormState>({
    companyName: 'Acme Corporation',
    language: 'en-US',
    timezone: 'America/New_York',
    theme: 'light',
    dateFormat: 'MM/DD/YYYY',
  });

  const handleChange = (field: keyof FormState, value: string | boolean) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formState);
  };

  return (
    <div className="settings-general">
      <div className="settings-general__header">
        <h1>General Settings</h1>
        <p>Manage general application settings and preferences</p>
      </div>

      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="company-name" className="form-label">
            Company Name
          </label>
          <input
            id="company-name"
            type="text"
            className="form-input"
            value={formState.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            placeholder="Enter company name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="language" className="form-label">
            Language
          </label>
          <select
            id="language"
            className="form-select"
            value={formState.language}
            onChange={(e) => handleChange('language', e.target.value)}
          >
            <option value="en-US">English (US)</option>
            <option value="en-GB">English (UK)</option>
            <option value="es-ES">Spanish</option>
            <option value="fr-FR">French</option>
            <option value="de-DE">German</option>
            <option value="zh-CN">Chinese (Simplified)</option>
            <option value="ja-JP">Japanese</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="timezone" className="form-label">
            Timezone
          </label>
          <select
            id="timezone"
            className="form-select"
            value={formState.timezone}
            onChange={(e) => handleChange('timezone', e.target.value)}
          >
            <option value="America/New_York">Eastern Time (ET)</option>
            <option value="America/Chicago">Central Time (CT)</option>
            <option value="America/Denver">Mountain Time (MT)</option>
            <option value="America/Los_Angeles">Pacific Time (PT)</option>
            <option value="Europe/London">London</option>
            <option value="Europe/Paris">Central European Time (CET)</option>
            <option value="Asia/Tokyo">Japan Standard Time (JST)</option>
            <option value="Asia/Shanghai">China Standard Time (CST)</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="theme" className="form-label">
            Theme
          </label>
          <div className="theme-toggle">
            <label className="theme-option">
              <input
                type="radio"
                name="theme"
                value="light"
                checked={formState.theme === 'light'}
                onChange={(e) => handleChange('theme', e.target.value)}
              />
              <span>Light</span>
            </label>
            <label className="theme-option">
              <input
                type="radio"
                name="theme"
                value="dark"
                checked={formState.theme === 'dark'}
                onChange={(e) => handleChange('theme', e.target.value)}
              />
              <span>Dark</span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="date-format" className="form-label">
            Date Format
          </label>
          <select
            id="date-format"
            className="form-select"
            value={formState.dateFormat}
            onChange={(e) => handleChange('dateFormat', e.target.value)}
          >
            <option value="MM/DD/YYYY">MM/DD/YYYY (US)</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY (Europe)</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD (ISO)</option>
            <option value="DD.MM.YYYY">DD.MM.YYYY</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn--primary">
            Save Changes
          </button>
          <button type="reset" className="btn btn--secondary">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
