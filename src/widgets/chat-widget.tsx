/*
 * Simplified Chat Widget for Jupyter AI Lab
 */

import { ReactWidget } from '@jupyterlab/apputils';
import { Signal } from '@lumino/signaling';
import { IRenderMimeRegistry } from '@jupyterlab/rendermime';
import React from 'react';
import { ChatWidget as ChatWidgetComponent } from '../components/ChatWidget';
import { chatIcon } from '../icons';
import { IActiveCellManager } from '../active-cell-manager';
import { ISelectionWatcher } from '../selection-watcher';

export class ChatWidget extends ReactWidget {
  name?: string;
  unreadMessages: number[] = [];
  unreadChanged = new Signal<this, number[]>(this);
  ready: Promise<void> = Promise.resolve();
  rmRegistry?: IRenderMimeRegistry;
  activeCellManager?: IActiveCellManager;
  selectionWatcher?: ISelectionWatcher;

  /**
   * 创建一个可嵌入侧边栏/主区域的聊天 Widget。
   */
  constructor(options?: any) {
    super();

    this.name = options?.model?.name ?? options?.id ?? 'chat';
    this.title.icon = chatIcon;
    this.title.caption = 'AI Chat';
    this.id = options?.id || 'jupyter-ai-lab-chat';
    this.rmRegistry = options?.rmRegistry;
    this.activeCellManager = options?.activeCellManager;
    this.selectionWatcher = options?.selectionWatcher;
  }

  /**
   * 渲染 React 聊天界面组件。
   */
  render(): JSX.Element {
    return (
      <ChatWidgetComponent
        roomId={this.name}
        rmRegistry={this.rmRegistry}
        activeCellManager={this.activeCellManager}
        selectionWatcher={this.selectionWatcher}
      />
    );
  }
}
