/**
 * Chat message component for Jupyter AI Lab
 */

import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Box } from '@mui/material';
import clsx from 'clsx';
import { IRenderMimeRegistry } from '@jupyterlab/rendermime';
import { Message } from '../api';
import { IUser, IChatMessage } from '../types';
import { ChatMessageHeader } from './messages/header';
import { MarkdownRenderer, MD_RENDERED_CLASS } from '../markdown-renderer';
import { ToolMessage } from './ToolMessage';
import { CodeToolbar } from './code-blocks';
import { IActiveCellManager } from '../active-cell-manager';
import { ISelectionWatcher } from '../selection-watcher';

interface ChatMessageProps {
  message: Message;
  isOwnMessage?: boolean;
  rmRegistry?: IRenderMimeRegistry;
  stacked?: boolean;
  activeCellManager?: IActiveCellManager;
  selectionWatcher?: ISelectionWatcher;
}

const MESSAGE_CLASS = 'jp-chat-message';
const MESSAGE_STACKED_CLASS = 'jp-chat-message-stacked';

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isOwnMessage = false,
  rmRegistry,
  stacked = false,
  activeCellManager,
  selectionWatcher
}) => {
  // Convert simplified Message to IChatMessage for Header
  const user: IUser = {
    username: message.sender,
    name: message.sender,
    display_name: message.sender,
    initials: message.sender.slice(0, 2).toUpperCase(),
    // Use a default color or generate one if possible
    color: isOwnMessage ? 'var(--jp-brand-color1)' : 'var(--jp-layout-color4)'
  };

  const chatMessage: IChatMessage = {
    type: 'msg',
    body: message.body,
    id: message.id,
    time: message.time / 1000, // Convert ms to seconds for Header
    sender: user,
    raw_time: false,
    stacked
  };

  // Rendering markdown
  const [renderedContent, setRenderedContent] = useState<HTMLElement | null>(
    null
  );

  useEffect(() => {
    if (!rmRegistry) {
      return;
    }
    const render = async () => {
      try {
        const renderer = await MarkdownRenderer.renderContent({
          content: message.body,
          rmRegistry
        });

        // Mount CodeToolbar for code blocks
        const preElements = renderer.node.querySelectorAll('pre');
        preElements.forEach(pre => {
            const code = pre.textContent || '';
            if (code.trim()) {
                const container = document.createElement('div');
                // Insert after the pre element
                if (pre.parentNode) {
                        pre.parentNode.insertBefore(container, pre.nextSibling);
                        const root = createRoot(container);
                        root.render(
                            <CodeToolbar 
                                content={code} 
                                activeCellManager={activeCellManager}
                                selectionWatcher={selectionWatcher}
                            />
                        );
                }
            }
        });

        setRenderedContent(renderer.node);
      } catch (e) {
        console.error('Failed to render markdown:', e);
      }
    };
    render();
  }, [message.body, rmRegistry, activeCellManager, selectionWatcher]);

  return (
    <Box
      sx={{
        ...(isOwnMessage && {
          marginLeft: '5%',
          border: 'none',
          padding: 2
        }),
        ...(!isOwnMessage && {
          padding: 2
        })
      }}
      className={clsx(MESSAGE_CLASS, stacked ? MESSAGE_STACKED_CLASS : '')}
    >
      <ChatMessageHeader message={chatMessage} isCurrentUser={isOwnMessage} />
      
      {(message.kind === 'tool_call' || message.kind === 'tool_result') ? (
        <ToolMessage kind={message.kind} content={message.body} />
      ) : (
        <Box
          sx={{
            ...(isOwnMessage && {
              backgroundColor: 'var(--jp-layout-color2)',
              borderRadius: 2,
              padding: 2
            })
          }}
        >
          {rmRegistry && renderedContent ? (
            <div
              className={MD_RENDERED_CLASS}
              ref={node => node && node.replaceChildren(renderedContent)}
            />
          ) : (
            <div className="jp-chat-message-body">{message.body}</div>
          )}
        </Box>
      )}
    </Box>
  );
};
