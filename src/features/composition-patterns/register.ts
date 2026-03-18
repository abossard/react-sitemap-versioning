import { registerComponent } from '@core/registry/registry';
import { CompositionLayout } from './CompositionLayout';
import { MonolithicBefore } from './MonolithicBefore';
import { ComposableAfter } from './ComposableAfter';

registerComponent(
  'composition-layout',
  'Composition Patterns Layout',
  { v1: CompositionLayout },
  'Layouts',
);

registerComponent(
  'composition-before',
  'Monolithic Before',
  { v1: MonolithicBefore },
  'Composition Patterns',
  'Monolithic global function — the anti-pattern',
);

registerComponent(
  'composition-after',
  'Composable After',
  { v1: ComposableAfter },
  'Composition Patterns',
  'Composable primitives — the solution',
);
