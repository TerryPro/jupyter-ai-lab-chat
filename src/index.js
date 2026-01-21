/*
 * Simplified Jupyter AI Lab Chat Extension
 */
import { ILayoutRestorer } from '@jupyterlab/application';
import { ICommandPalette, WidgetTracker } from '@jupyterlab/apputils';
import { chatIcon } from './icons';
import { ChatWidget } from './widgets';
const pluginId = 'jupyter-ai-lab-chat-extension:plugin';
/**
 * Simplified chat widget tracker
 */
const chatTracker = {
  id: 'jupyter-ai-lab-chat-extension:tracker',
  description: 'Tracker for Jupyter AI Lab chat widgets',
  autoStart: true,
  activate: (app, restorer) => {
    const tracker = new WidgetTracker({
      namespace: 'jupyter-ai-lab-chat'
    });
    // Restore chat widgets on reload
    if (restorer) {
      void restorer.restore(tracker, {
        command: 'jupyter-ai-lab-chat:open',
        name: () => 'Jupyter AI Lab Chat'
      });
    }
    return tracker;
  }
};
/**
 * Main chat extension plugin
 */
const chatPlugin = {
  id: pluginId,
  description: 'Jupyter AI Lab Chat extension',
  autoStart: true,
  requires: [ICommandPalette],
  optional: [ILayoutRestorer],
  activate: (app, palette, restorer, tracker) => {
    const { commands, shell } = app;
    // Add command to open chat
    commands.addCommand('jupyter-ai-lab-chat:open', {
      label: 'Open AI Chat',
      caption: 'Open Jupyter AI Lab Chat',
      icon: chatIcon,
      execute: () => {
        // Check if chat is already open
        const existing =
          tracker === null || tracker === void 0
            ? void 0
            : tracker.find(widget => widget.id === 'jupyter-ai-lab-chat');
        if (existing) {
          shell.activateById(existing.id);
          return existing;
        }
        // Create new chat widget
        const chatWidget = new ChatWidget();
        chatWidget.id = 'jupyter-ai-lab-chat';
        chatWidget.title.label = 'AI Chat';
        chatWidget.title.closable = true;
        // Add to main area
        shell.add(chatWidget, 'main');
        // Track the widget
        if (tracker) {
          tracker.add(chatWidget);
        }
        return chatWidget;
      }
    });
    // Add command to palette
    palette.addItem({
      command: 'jupyter-ai-lab-chat:open',
      category: 'AI Tools'
    });
    console.log('Jupyter AI Lab Chat extension is activated!');
  }
};
export default [chatTracker, chatPlugin];
//# sourceMappingURL=index.js.map
