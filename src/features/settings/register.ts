import { registerComponent } from '@core/registry/registry';
import { SettingsLayout } from './SettingsLayout';
import { SettingsGeneral } from './SettingsGeneral';
import { SettingsNotifications } from './SettingsNotifications';

registerComponent('settings-layout', 'Settings Layout', { v1: SettingsLayout }, 'Layouts');
registerComponent('settings-general', 'General Settings', { v1: SettingsGeneral }, 'Pages', 'General app settings');
registerComponent('settings-notifications', 'Notification Settings', { v1: SettingsNotifications }, 'Pages', 'Notification preferences');
