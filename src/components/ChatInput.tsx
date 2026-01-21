/**
 * Chat input component for Jupyter AI Lab
 * Replicated from jupyter-chat design
 */

import { Box, TextField, IconButton } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import clsx from 'clsx';
import React, { useState, useRef } from 'react';

// Use same class names as reference for potential css compatibility
const INPUT_BOX_CLASS = 'jp-chat-input-container';
const INPUT_TEXTFIELD_CLASS = 'jp-chat-input-textfield';
const INPUT_TOOLBAR_CLASS = 'jp-chat-input-toolbar';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
  placeholder = 'Type a chat message, @ to mention...'
}) => {
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSendMessage = () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage && !disabled) {
      onSendMessage(trimmedMessage);
      setMessage('');
      // Focus back after send
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      if (!event.shiftKey) {
        // Send message
        event.preventDefault();
        event.stopPropagation();
        handleSendMessage();
      }
      // If shift+enter, let default behavior happen (new line)
    }
  };

  const handleAttach = () => {
    // Placeholder for attachment functionality
    alert('Attachments are not yet supported in this view.');
  };

  return (
    <Box
      className={clsx(INPUT_BOX_CLASS)}
      sx={{
        padding: 2,
        boxSizing: 'border-box'
      }}
    >
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'var(--jp-border-color1)',
          borderRadius: 2,
          transition: 'border-color 0.2s ease',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backgroundColor: 'var(--jp-layout-color0)',
          '&:focus-within': {
            borderColor: 'var(--jp-brand-color1, #1976d2)'
          }
        }}
      >
        {/* Input Area */}
        <TextField
          fullWidth
          variant="standard"
          className={INPUT_TEXTFIELD_CLASS}
          multiline
          maxRows={10}
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          inputRef={inputRef}
          disabled={disabled}
          sx={{
            padding: 1.5,
            margin: 0,
            boxSizing: 'border-box',
            backgroundColor: 'transparent',
            '& .MuiInputBase-root': {
              padding: 0,
              '&:before': { display: 'none' },
              '&:after': { display: 'none' }
            },
            '& .MuiInputBase-input': {
              overflowWrap: 'break-word',
              wordBreak: 'break-word'
            }
          }}
          InputProps={{
            disableUnderline: true
          }}
        />

        {/* Toolbar Area */}
        <Box
          className={INPUT_TOOLBAR_CLASS}
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 1,
            padding: 1,
            borderTop: '1px solid',
            borderColor: 'var(--jp-border-color1)',
            backgroundColor: 'var(--jp-layout-color0)',
            transition: 'background-color 0.2s ease'
          }}
        >
          {/* Attach Button */}
          <IconButton
            onClick={handleAttach}
            disabled={disabled}
            size="small"
            title="Add attachment"
            sx={{ color: 'var(--jp-ui-font-color1)' }}
          >
            <AttachFileIcon fontSize="small" />
          </IconButton>

          {/* Send Button */}
          <IconButton
            onClick={handleSendMessage}
            disabled={disabled || !message.trim()}
            size="small"
            title="Send message (Enter)"
            color="primary"
            sx={{
              color:
                disabled || !message.trim()
                  ? 'var(--jp-ui-font-color3)'
                  : 'var(--jp-brand-color1, #1976d2)'
            }}
          >
            <ArrowUpwardIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};
