/**
 * Chat message component for Jupyter AI Lab
 */
import React from 'react';
export const ChatMessage = ({ message, isOwnMessage = false }) => {
  const formatTime = timestamp => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  return React.createElement(
    'div',
    {
      className: `jp-chat-message ${isOwnMessage ? 'jp-chat-message-own' : ''}`
    },
    React.createElement(
      'div',
      { className: 'jp-chat-message-header' },
      React.createElement(
        'span',
        { className: 'jp-chat-message-sender' },
        message.sender
      ),
      React.createElement(
        'span',
        { className: 'jp-chat-message-time' },
        formatTime(message.time)
      )
    ),
    React.createElement(
      'div',
      { className: 'jp-chat-message-body' },
      message.body
    )
  );
};
//# sourceMappingURL=ChatMessage.js.map
