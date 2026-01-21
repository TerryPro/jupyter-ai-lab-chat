/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Token } from '@lumino/coreutils';
/**
 * The token providing the chat footer registry.
 */
export const IMessageFooterRegistry = new Token(
  '@jupyter/chat:ChatFooterRegistry'
);
/**
 * The default implementation of the message footer registry.
 */
export class MessageFooterRegistry {
  constructor() {
    this._footers = {};
  }
  /**
   * Get the footer from the registry.
   */
  getFooter() {
    return this._footers;
  }
  /**
   * Add a message footer.
   * If several extension add footers, only the last one will be displayed.
   */
  addSection(footer) {
    this._footers[footer.position] = footer;
  }
}
//# sourceMappingURL=footers.js.map
