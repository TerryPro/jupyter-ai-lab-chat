/**
 * Chat input component for Jupyter AI Lab
 */
import React, { useState, useRef } from 'react';
export const ChatInput = ({
  onSendMessage,
  disabled = false,
  placeholder = 'Type a message...'
}) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);
  const handleSubmit = () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage && !disabled) {
      onSendMessage(trimmedMessage);
      setMessage('');
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };
  const handleKeyPress = event => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };
  const handleInputChange = event => {
    setMessage(event.target.value);
    // Auto-resize textarea
    const textarea = event.target;
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  };
  return React.createElement(
    'div',
    { className: 'jp-chat-input-container' },
    React.createElement(
      'div',
      { className: 'jp-chat-input-wrapper' },
      React.createElement('textarea', {
        ref: textareaRef,
        className: 'jp-chat-input',
        value: message,
        onChange: handleInputChange,
        onKeyPress: handleKeyPress,
        placeholder: placeholder,
        disabled: disabled,
        rows: 1
      }),
      React.createElement(
        'button',
        {
          className: 'jp-chat-send-button',
          onClick: handleSubmit,
          disabled: !message.trim() || disabled,
          title: 'Send message (Enter)'
        },
        'Send'
      )
    )
  );
};
//# sourceMappingURL=ChatInput.js.map
