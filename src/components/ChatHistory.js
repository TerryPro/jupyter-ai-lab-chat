/**
 * Chat history component for Jupyter AI Lab
 */
import React, { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
export const ChatHistory = ({ messages, currentUser = 'user' }) => {
  const messagesEndRef = useRef(null);
  const scrollToBottom = () => {
    var _a;
    (_a = messagesEndRef.current) === null || _a === void 0
      ? void 0
      : _a.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  return React.createElement(
    'div',
    { className: 'jp-chat-history' },
    React.createElement(
      'div',
      { className: 'jp-chat-messages' },
      messages.length === 0
        ? React.createElement(
            'div',
            { className: 'jp-chat-empty' },
            React.createElement(
              'p',
              null,
              'No messages yet. Start a conversation!'
            )
          )
        : messages.map(message =>
            React.createElement(ChatMessage, {
              key: message.id,
              message: message,
              isOwnMessage: message.sender === currentUser
            })
          ),
      React.createElement('div', { ref: messagesEndRef })
    )
  );
};
//# sourceMappingURL=ChatHistory.js.map
