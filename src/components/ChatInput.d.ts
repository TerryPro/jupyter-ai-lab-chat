/**
 * Chat input component for Jupyter AI Lab
 */
import React from 'react';
interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}
export declare const ChatInput: React.FC<ChatInputProps>;
export {};
