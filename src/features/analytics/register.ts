import { registerComponent } from '@core/registry/registry';
import { AnalyticsLayout } from './AnalyticsLayout';
import { AnalyticsProduction } from './AnalyticsProduction';
import { AnalyticsQuality } from './AnalyticsQuality';

registerComponent('analytics-layout', 'Analytics Layout', { v1: AnalyticsLayout }, 'Layouts');
registerComponent('analytics-production', 'Production Analytics', { v1: AnalyticsProduction }, 'Pages', 'Production metrics & trends');
registerComponent('analytics-quality', 'Quality Analytics', { v1: AnalyticsQuality }, 'Pages', 'Quality control analytics');
