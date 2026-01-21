/**
 * Chat history component for Jupyter AI Lab
 */
import React from 'react';
import { Message } from '../api';
interface ChatHistoryProps {
  messages: Message[];
  currentUser?: string;
}
export declare const ChatHistory: React.FC<ChatHistoryProps>;
export {};
