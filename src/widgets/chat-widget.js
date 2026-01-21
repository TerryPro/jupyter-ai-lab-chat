/*
 * Simplified Chat Widget for Jupyter AI Lab
 */
import { ReactWidget } from '@jupyterlab/apputils';
import React from 'react';
import { ChatWidget as ChatWidgetComponent } from '../components/ChatWidget';
import { chatIcon } from '../icons';
export class ChatWidget extends ReactWidget {
  constructor(options) {
    super();
    this.title.icon = chatIcon;
    this.title.caption = 'AI Chat';
    this.id =
      (options === null || options === void 0 ? void 0 : options.id) ||
      'jupyter-ai-lab-chat';
  }
  render() {
    return React.createElement(ChatWidgetComponent, null);
  }
}
//# sourceMappingURL=chat-widget.js.map
