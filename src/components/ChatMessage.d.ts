/**
 * Chat message component for Jupyter AI Lab
 */
import React from 'react';
import { Message } from '../api';
interface ChatMessageProps {
  message: Message;
  isOwnMessage?: boolean;
}
export declare const ChatMessage: React.FC<ChatMessageProps>;
export {};
