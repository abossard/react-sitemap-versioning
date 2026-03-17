import { registerComponent } from '@core/registry/registry';
import { DashboardV1 } from './DashboardV1';
import { DashboardV2 } from './DashboardV2';

registerComponent(
  'dashboard',
  'Dashboard',
  { v1: DashboardV1, v2: DashboardV2 },
  'Pages',
  'Main production dashboard with KPIs'
);
