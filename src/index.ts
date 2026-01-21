/*
 * Simplified Jupyter AI Lab Chat Extension
 */

import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin,
  ILayoutRestorer
} from '@jupyterlab/application';
import {
  ICommandPalette,
  WidgetTracker,
  InputDialog
} from '@jupyterlab/apputils';
import { IRenderMimeRegistry } from '@jupyterlab/rendermime';
import { INotebookTracker } from '@jupyterlab/notebook';
import { chatIcon } from './icons';
import { ChatWidget, MultiChatPanel } from './widgets';
import { Widget } from '@lumino/widgets';
import { ChatAPI } from './api';
import { ActiveCellManager } from './active-cell-manager';
import { SelectionWatcher } from './selection-watcher';

const pluginId = 'jupyter-ai-lab-chat-extension:plugin';

/**
 * Simplified chat widget tracker
 */
const chatTracker: JupyterFrontEndPlugin<WidgetTracker<ChatWidget>> = {
  id: 'jupyter-ai-lab-chat-extension:tracker',
  description: 'Tracker for Jupyter AI Lab chat widgets',
  autoStart: true,
  activate: (app: JupyterFrontEnd, restorer: ILayoutRestorer | null) => {
    const tracker = new WidgetTracker<ChatWidget>({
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
const chatPlugin: JupyterFrontEndPlugin<void> = {
  id: pluginId,
  description: 'Jupyter AI Lab Chat extension',
  autoStart: true,
  requires: [ICommandPalette, IRenderMimeRegistry, INotebookTracker],
  optional: [ILayoutRestorer],
  activate: (
    app: JupyterFrontEnd,
    palette: ICommandPalette,
    rmRegistry: IRenderMimeRegistry,
    notebookTracker: INotebookTracker,
    restorer: ILayoutRestorer | null,
    tracker: WidgetTracker<ChatWidget> | null
  ) => {
    const { commands, shell } = app;

    // Initialize global managers
    const activeCellManager = new ActiveCellManager({
      tracker: notebookTracker,
      shell: app.shell
    });
    const selectionWatcher = new SelectionWatcher({ shell: app.shell });

    // Add command to open chat
    commands.addCommand('jupyter-ai-lab-chat:open', {
      label: 'Open AI Chat',
      caption: 'Open Jupyter AI Lab Chat',
      icon: chatIcon,
      execute: async (args: any) => {
        let selectedChatId = args?.id as string;

        // If no ID provided (interactive mode), show dialog
        if (!selectedChatId) {
          // Fetch chat list
          const api = new ChatAPI();
          let chats: string[] = [];
          try {
            chats = await api.listChats();
          } catch (e) {
            console.error('Failed to list chats', e);
          }

          // Show dialog if we have existing chats, or just allow creating new ones
          const items = ['Create New Chat', ...chats];
          const result = await InputDialog.getItem({
            title: 'Open Chat',
            label: 'Select a chat history or create a new one:',
            items: items,
            current: 'Create New Chat',
            editable: false
          });

          if (result.button.accept && result.value) {
            if (result.value !== 'Create New Chat') {
              selectedChatId = result.value;
            } else {
              // Generate new ID based on timestamp
              selectedChatId = `chat_${Date.now()}`;
            }
          } else {
            // User cancelled
            return;
          }
        }

        // If still no ID (shouldn't happen unless logic error above), fallback
        if (!selectedChatId) {
          selectedChatId = 'jupyter-ai-lab-chat';
        }

        // Check if chat is already open
        const existing = tracker?.find(widget => widget.id === selectedChatId);
        if (existing) {
          shell.activateById(existing.id);
          return existing;
        }

        //// Create widget
        const chatWidget = new ChatWidget({
          id: selectedChatId,
          rmRegistry,
          activeCellManager,
          selectionWatcher
        });
        // Use ID as label, or 'AI Chat' if it's the default one
        chatWidget.title.label =
          selectedChatId === 'jupyter-ai-lab-chat' ? 'AI Chat' : selectedChatId;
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

    // Add a side panel (same look-and-feel as Jupyter Chat)
    const existingSidePanel = Array.from(shell.widgets('left')).find(
      (w: Widget) => w.id === 'jupyter-ai-lab-chat::side-panel'
    );
    if (!existingSidePanel) {
      /**
       * 创建一个新的聊天模型描述。
       */
      const sidePanel = new MultiChatPanel({
        rmRegistry,
        createModel: async (name?: string) => {
          const chatName = name ?? `chat_${Date.now()}`;
          return {
            model: { name: chatName },
            displayName: chatName
          };
        },
        getChatNames: async () => {
          const api = new ChatAPI();
          try {
            const chats = await api.listChats();
            const chatMap: { [name: string]: string } = {};
            chats.forEach(c => {
              chatMap[c] = c;
            });
            return chatMap;
          } catch (e) {
            console.error('Failed to list chats', e);
            return {};
          }
        },

        /**
         * 将指定聊天移动到主区域打开。
         */
        openInMain: async (name: string) => {
          const widgetId = `jupyter-ai-lab-chat::main::${name}`;
          const existing = Array.from(shell.widgets('main')).find(
            (w: Widget) => w.id === widgetId
          );
          if (existing) {
            shell.activateById(existing.id);
            return true;
          }

          const widget = new ChatWidget({
            model: { name },
            id: widgetId,
            rmRegistry,
            activeCellManager,
            selectionWatcher
          });
          widget.title.label = name.toUpperCase();
          widget.title.closable = true;
          shell.add(widget, 'main');
          return true;
        },

        /**
         * 重命名聊天（当前实现仅影响 UI 展示与 roomId）。
         */
        renameChat: async (_oldName: string, _newName: string) => true,
        activeCellManager,
        selectionWatcher
      } as any);
      sidePanel.id = 'jupyter-ai-lab-chat::side-panel';
      sidePanel.title.icon = chatIcon;
      sidePanel.title.caption = 'AI Lab Chat';

      shell.add(sidePanel, 'left', { rank: 900 });
    }

    console.log('Jupyter AI Lab Chat extension is activated!');
  }
};

export default [chatTracker, chatPlugin];
