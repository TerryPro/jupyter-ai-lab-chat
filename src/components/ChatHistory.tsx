/**
 * Chat history component for Jupyter AI Lab
 */

import React, { useEffect, useRef } from 'react';
import { IRenderMimeRegistry } from '@jupyterlab/rendermime';
import { Message } from '../api';
import { ChatMessage } from './ChatMessage';
import { IActiveCellManager } from '../active-cell-manager';
import { ISelectionWatcher } from '../selection-watcher';

interface ChatHistoryProps {
  messages: Message[];
  currentUser?: string;
  rmRegistry?: IRenderMimeRegistry;
  activeCellManager?: IActiveCellManager;
  selectionWatcher?: ISelectionWatcher;
}

export const ChatHistory: React.FC<ChatHistoryProps> = ({
  messages,
  currentUser = 'user',
  rmRegistry,
  activeCellManager,
  selectionWatcher
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="jp-chat-history">
      <div className="jp-chat-messages">
        {messages.length === 0 ? (
          <div className="jp-chat-empty">
            <p>No messages yet. Start a conversation!</p>
          </div>
        ) : (
          messages.map((message, index) => {
            const isOwnMessage = message.sender === currentUser;
            // Simple stacking logic: if previous message is from same sender, stack it
            const previousMessage = index > 0 ? messages[index - 1] : null;
            const stacked = previousMessage
              ? previousMessage.sender === message.sender
              : false;
            return (
              <ChatMessage
                key={message.id}
                message={message}
                isOwnMessage={isOwnMessage}
                rmRegistry={rmRegistry}
                stacked={stacked}
                activeCellManager={activeCellManager}
                selectionWatcher={selectionWatcher}
              />
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
