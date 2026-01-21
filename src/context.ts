/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */

import { createContext, useContext } from 'react';

export interface IChatProps {
  roomId?: string;
  currentUser?: string;
  model?: any; // IChatModel
  rmRegistry?: any; // IRenderMimeRegistry
  chatCommandRegistry?: any; // IChatCommandRegistry
  attachmentOpenerRegistry?: any; // IAttachmentOpenerRegistry
  inputToolbarRegistry?: any; // IInputToolbarRegistry
  messageFooterRegistry?: any; // IMessageFooterRegistry
  welcomeMessage?: string;
  area?: string; // ChatArea
}

export const ChatReactContext = createContext<IChatProps | undefined>(
  undefined
);

export function useChatContext(): IChatProps {
  const context = useContext(ChatReactContext);
  if (!context) {
    throw new Error('The chat context is missing in the chat');
  }
  return context;
}
