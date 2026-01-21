import { JupyterFrontEndPlugin } from '@jupyterlab/application';
import { WidgetTracker } from '@jupyterlab/apputils';
import { ChatWidget } from './widgets';
declare const _default: (
  | JupyterFrontEndPlugin<WidgetTracker<ChatWidget>>
  | JupyterFrontEndPlugin<void>
)[];
export default _default;
