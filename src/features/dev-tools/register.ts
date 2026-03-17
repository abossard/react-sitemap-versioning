import { registerComponent } from '@core/registry/registry';
import { DevToolsLayout } from './DevToolsLayout';
import { ShowcasePage } from './ShowcasePage';
import { SitemapViewer } from './SitemapViewer';

registerComponent('dev-tools-layout', 'Dev Tools Layout', { v1: DevToolsLayout }, 'Layouts');
registerComponent('showcase', 'Component Showcase', { v1: ShowcasePage }, 'Dev Tools', 'All components rendered');
registerComponent('sitemap-viewer', 'Sitemap Viewer', { v1: SitemapViewer }, 'Dev Tools', 'View sitemap configuration');
