/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { createContext, useContext } from 'react';
export const ChatReactContext = createContext(undefined);
export function useChatContext() {
  const context = useContext(ChatReactContext);
  if (!context) {
    throw new Error('The chat context is missing in the chat');
  }
  return context;
}
//# sourceMappingURL=context.js.map
