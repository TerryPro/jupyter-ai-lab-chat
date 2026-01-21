/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Token } from '@lumino/coreutils';
/**
 * The token for the chat command registry, which can be provided by an extension
 * using @jupyter/chat package.
 */
export const IChatCommandRegistry = new Token(
  '@jupyter/chat:IChatCommandRegistry'
);
/**
 * Default chat command registry implementation.
 */
export class ChatCommandRegistry {
  constructor() {
    this._providers = new Map();
  }
  addProvider(provider) {
    this._providers.set(provider.id, provider);
  }
  getProviders() {
    return Array.from(this._providers.values());
  }
  async onSubmit(inputModel) {
    for (const provider of this._providers.values()) {
      await provider.onSubmit(inputModel);
    }
  }
}
//# sourceMappingURL=chat-commands.js.map
