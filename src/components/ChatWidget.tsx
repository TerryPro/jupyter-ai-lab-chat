/**
 * Main chat widget component for Jupyter AI Lab
 */

import React, { useState, useEffect } from 'react';
import { IRenderMimeRegistry } from '@jupyterlab/rendermime';
import { SimplifiedChat } from '../simplified-chat';
import { Message } from '../api';
import { ChatHistory } from './ChatHistory';
import { ChatInput } from './ChatInput';
import { IActiveCellManager } from '../active-cell-manager';
import { ISelectionWatcher } from '../selection-watcher';

interface ChatWidgetProps {
  roomId?: string;
  currentUser?: string;
  rmRegistry?: IRenderMimeRegistry;
  activeCellManager?: IActiveCellManager;
  selectionWatcher?: ISelectionWatcher;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({
  roomId = 'default',
  currentUser = 'user',
  rmRegistry,
  activeCellManager,
  selectionWatcher
  // Updated default placeholder to match reference UI
  // Although the user might not pass this prop, updating the default here ensures consistency
}) => {
  const [chat] = useState(() => new SimplifiedChat(roomId));
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * 初始化聊天：加载历史消息并建立 SSE 连接。
   */
  useEffect(() => {
    const initializeChat = async () => {
      const unsubscribe = chat.onMessagesChanged(newMessages => {
        setMessages(newMessages);
      });

      try {
        setIsLoading(true);
        setError(null);
        await chat.initialize();
        setMessages(chat.getMessages());
        return unsubscribe;
      } catch (err) {
        console.error('Failed to initialize chat:', err);
        setError(
          err instanceof Error ? err.message : 'Failed to initialize chat'
        );
        unsubscribe();
      } finally {
        setIsLoading(false);
      }
    };

    const cleanup = initializeChat();

    return () => {
      cleanup?.then(unsubscribe => unsubscribe?.());
      chat.destroy();
    };
  }, [chat, roomId]);

  /**
   * 重试初始化（仅重连/重拉取，不刷新整个页面）。
   */
  const handleRetry = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await chat.initialize();
    } catch (err) {
      setError(err instanceof Error ? err.message : '初始化失败');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (messageBody: string) => {
    try {
      await chat.sendMessage(messageBody, currentUser);
    } catch (err) {
      console.error('Failed to send message:', err);
      setError(err instanceof Error ? err.message : 'Failed to send message');
    }
  };

  return (
    <div className="jp-chat-widget">
      <div className="jp-chat-connection-status">
        {isLoading ? 'Connecting...' : error ? 'Disconnected' : 'Connected'}
      </div>

      {error && (
        <div className="jp-chat-error">
          <div className="jp-chat-error-content">
            <h3>连接失败</h3>
            <p>{error}</p>
            <button onClick={handleRetry} className="jp-chat-retry-button">
              重试
            </button>
          </div>
        </div>
      )}

      <ChatHistory
        messages={messages}
        currentUser={currentUser}
        rmRegistry={rmRegistry}
        activeCellManager={activeCellManager}
        selectionWatcher={selectionWatcher}
      />

      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isLoading || !!error}
        placeholder={
          isLoading
            ? 'Connecting...'
            : error
              ? '后端未连接，无法发送'
              : 'Type a chat message, @ to mention...'
        }
      />
    </div>
  );
};
