import { registerComponent } from '@core/registry/registry';
import { SupportActiveV1 } from './SupportActiveV1';
import { SupportActiveV2 } from './SupportActiveV2';
import { SupportHistory } from './SupportHistory';
import { SupportNew } from './SupportNew';
import { SupportLayout } from './SupportLayout';

registerComponent('support-layout', 'Support Layout', { v1: SupportLayout }, 'Layouts');
registerComponent('support-active', 'Active Support Cases', { v1: SupportActiveV1, v2: SupportActiveV2 }, 'Pages', 'Active support tickets');
registerComponent('support-history', 'Case History', { v1: SupportHistory }, 'Pages', 'Historical support cases');
registerComponent('support-new', 'New Case', { v1: SupportNew }, 'Pages', 'Create new support case');
