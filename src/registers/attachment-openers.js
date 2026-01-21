/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { Token } from '@lumino/coreutils';
/**
 * The token for the attachments opener registry, which can be provided by an extension
 * using @jupyter/chat package.
 */
export const IAttachmentOpenerRegistry = new Token(
  '@jupyter/chat:IAttachmentOpenerRegistry'
);
/**
 * The default registry, a Map object.
 */
export class AttachmentOpenerRegistry extends Map {}
//# sourceMappingURL=attachment-openers.js.map
