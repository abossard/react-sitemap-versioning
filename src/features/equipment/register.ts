import { registerComponent } from '@core/registry/registry';
import { EquipmentLayout } from './EquipmentLayout';
import { EquipmentStatusV1 } from './EquipmentStatusV1';
import { EquipmentStatusV2 } from './EquipmentStatusV2';
import { EquipmentMaintenance } from './EquipmentMaintenance';

registerComponent('equipment-layout', 'Equipment Layout', { v1: EquipmentLayout }, 'Layouts');
registerComponent('equipment-status', 'Machine Status', { v1: EquipmentStatusV1, v2: EquipmentStatusV2 }, 'Pages', 'Real-time machine status');
registerComponent('equipment-maintenance', 'Maintenance Schedule', { v1: EquipmentMaintenance }, 'Pages', 'Maintenance calendar');
