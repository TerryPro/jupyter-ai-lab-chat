/**
 * Main chat widget component for Jupyter AI Lab
 */
import React, { useState, useEffect } from 'react';
import { SimplifiedChat } from '../simplified-chat';
import { ChatHistory } from './ChatHistory';
import { ChatInput } from './ChatInput';
export const ChatWidget = ({ roomId = 'default', currentUser = 'user' }) => {
  const [chat] = useState(() => new SimplifiedChat(roomId));
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const initializeChat = async () => {
      try {
        setIsLoading(true);
        setError(null);
        await chat.initialize();
        // Set up message change listener
        const unsubscribe = chat.onMessagesChanged(newMessages => {
          setMessages(newMessages);
        });
        return unsubscribe;
      } catch (err) {
        console.error('Failed to initialize chat:', err);
        setError(
          err instanceof Error ? err.message : 'Failed to initialize chat'
        );
      } finally {
        setIsLoading(false);
      }
    };
    const cleanup = initializeChat();
    return () => {
      cleanup === null || cleanup === void 0
        ? void 0
        : cleanup.then(unsubscribe =>
            unsubscribe === null || unsubscribe === void 0
              ? void 0
              : unsubscribe()
          );
      chat.destroy();
    };
  }, [chat, roomId]);
  const handleSendMessage = async messageBody => {
    try {
      await chat.sendMessage(messageBody, currentUser);
    } catch (err) {
      console.error('Failed to send message:', err);
      setError(err instanceof Error ? err.message : 'Failed to send message');
    }
  };
  if (error) {
    return React.createElement(
      'div',
      { className: 'jp-chat-error' },
      React.createElement(
        'div',
        { className: 'jp-chat-error-content' },
        React.createElement('h3', null, 'Error'),
        React.createElement('p', null, error),
        React.createElement(
          'button',
          {
            onClick: () => window.location.reload(),
            className: 'jp-chat-retry-button'
          },
          'Retry'
        )
      )
    );
  }
  return React.createElement(
    'div',
    { className: 'jp-chat-widget' },
    React.createElement(
      'div',
      { className: 'jp-chat-header' },
      React.createElement('h2', null, 'Jupyter AI Lab Chat'),
      React.createElement(
        'div',
        { className: 'jp-chat-status' },
        isLoading ? 'Connecting...' : 'Connected'
      )
    ),
    React.createElement(ChatHistory, {
      messages: messages,
      currentUser: currentUser
    }),
    React.createElement(ChatInput, {
      onSendMessage: handleSendMessage,
      disabled: isLoading,
      placeholder: isLoading ? 'Connecting...' : 'Ask me anything...'
    })
  );
};
//# sourceMappingURL=ChatWidget.js.map
