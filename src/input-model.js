/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { UUID } from '@lumino/coreutils';
import { Signal } from '@lumino/signaling';
/**
 * The input model.
 */
export class InputModel {
  constructor(options) {
    var _a, _b, _c, _d;
    /**
     * Function to send a message.
     */
    this.send = input => {
      this._onSend(input, this);
      this.value = '';
    };
    /**
     * Add attachment to send with next message.
     */
    this.addAttachment = attachment => {
      // Use JSON comparison to detect duplicates (same as in YChat.setAttachment)
      const attachmentJson = JSON.stringify(attachment);
      const duplicateAttachment = this._attachments.find(
        att => JSON.stringify(att) === attachmentJson
      );
      if (duplicateAttachment) {
        return;
      }
      // Merge cells from same notebook into the same attachment
      if (attachment.type === 'notebook' && attachment.cells) {
        const existingNotebookIndex = this._attachments.findIndex(
          att => att.type === 'notebook' && att.value === attachment.value
        );
        if (existingNotebookIndex !== -1) {
          const existingAttachment = this._attachments[existingNotebookIndex];
          const existingCells = existingAttachment.cells || [];
          // Filter out duplicate cells
          const newCells = attachment.cells.filter(
            newCell =>
              !existingCells.some(
                existingCell => existingCell.id === newCell.id
              )
          );
          if (!newCells.length) {
            return;
          }
          this._attachments[existingNotebookIndex] = {
            ...existingAttachment,
            cells: [...existingCells, ...newCells]
          };
          this._attachmentsChanged.emit([...this._attachments]);
          return;
        }
      }
      this._attachments.push(attachment);
      this._attachmentsChanged.emit([...this._attachments]);
    };
    /**
     * Remove attachment to be sent.
     */
    this.removeAttachment = attachment => {
      // Use JSON comparison to detect duplicates (same as in YChat.setAttachment)
      const attachmentJson = JSON.stringify(attachment);
      const attachmentIndex = this._attachments.findIndex(
        att => JSON.stringify(att) === attachmentJson
      );
      if (attachmentIndex === -1) {
        return;
      }
      this._attachments.splice(attachmentIndex, 1);
      this._attachmentsChanged.emit([...this._attachments]);
    };
    /**
     * Update attachments.
     */
    this.clearAttachments = () => {
      this._attachments = [];
      this._attachmentsChanged.emit([]);
    };
    /**
     * Clear mentions list.
     */
    this.clearMentions = () => {
      this._mentions = [];
    };
    this._cursorIndex = null;
    this._currentWord = null;
    this._valueChanged = new Signal(this);
    this._cursorIndexChanged = new Signal(this);
    this._currentWordChanged = new Signal(this);
    this._configChanged = new Signal(this);
    this._focusInputSignal = new Signal(this);
    this._attachmentsChanged = new Signal(this);
    this._onDisposed = new Signal(this);
    this._isDisposed = false;
    this._id =
      (_a = options.id) !== null && _a !== void 0
        ? _a
        : `input-${UUID.uuid4()}`;
    this._onSend = options.onSend;
    this._chatContext = options.chatContext;
    this._value = options.value || '';
    this._attachments = options.attachments || [];
    this._mentions = options.mentions || [];
    this.cursorIndex = options.cursorIndex || this.value.length;
    this._activeCellManager =
      (_b = options.activeCellManager) !== null && _b !== void 0 ? _b : null;
    this._selectionWatcher =
      (_c = options.selectionWatcher) !== null && _c !== void 0 ? _c : null;
    this._documentManager =
      (_d = options.documentManager) !== null && _d !== void 0 ? _d : null;
    this._config = {
      ...options.config
    };
    this.cancel = options.onCancel;
  }
  /**
   * The chat context (a readonly subset of the chat model);
   */
  get chatContext() {
    return this._chatContext;
  }
  set chatContext(value) {
    this._chatContext = value;
  }
  /**
   * Unique identifier for the input (needed for drag-and-drop).
   */
  get id() {
    return this._id;
  }
  /**
   * The entire input value.
   */
  get value() {
    return this._value;
  }
  set value(newInput) {
    this._value = newInput;
    this._valueChanged.emit(newInput);
  }
  /**
   * A signal emitting when the value has changed.
   */
  get valueChanged() {
    return this._valueChanged;
  }
  /**
   * The cursor position in the input.
   */
  get cursorIndex() {
    return this._cursorIndex;
  }
  set cursorIndex(newIndex) {
    if (newIndex === null || newIndex > this._value.length) {
      return;
    }
    this._cursorIndex = newIndex;
    this._cursorIndexChanged.emit(newIndex);
    if (this._cursorIndex === null) {
      return;
    }
    const currentWord = Private.getCurrentWord(this._value, this._cursorIndex);
    if (currentWord !== this._currentWord) {
      this._currentWord = currentWord;
      this._currentWordChanged.emit(this._currentWord);
    }
  }
  /**
   * A signal emitting when the cursor position has changed.
   */
  get cursorIndexChanged() {
    return this._cursorIndexChanged;
  }
  /**
   * The current word behind the user's cursor, space-separated.
   */
  get currentWord() {
    return this._currentWord;
  }
  /**
   * A signal emitting when the current word has changed.
   */
  get currentWordChanged() {
    return this._currentWordChanged;
  }
  /**
   * Get the active cell manager.
   */
  get activeCellManager() {
    return this._activeCellManager;
  }
  /**
   * Get the selection watcher.
   */
  get selectionWatcher() {
    return this._selectionWatcher;
  }
  /**
   * Get the document manager.
   */
  get documentManager() {
    return this._documentManager;
  }
  /**
   * The input configuration.
   */
  get config() {
    return this._config;
  }
  set config(value) {
    this._config = { ...this._config, ...value };
    this._configChanged.emit(this._config);
  }
  /**
   * A signal emitting when the configuration is updated.
   */
  get configChanged() {
    return this._configChanged;
  }
  /**
   * Function to request the focus on the input of the chat.
   */
  focus() {
    this._focusInputSignal.emit();
  }
  /**
   * A signal emitting when the focus is requested on the input.
   */
  get focusInputSignal() {
    return this._focusInputSignal;
  }
  /**
   * The attachments list.
   */
  get attachments() {
    return this._attachments;
  }
  /**
   * A signal emitting when the input attachments changed.
   */
  get attachmentsChanged() {
    return this._attachmentsChanged;
  }
  /**
   * Replace the current word in the input with a new one.
   */
  replaceCurrentWord(newWord) {
    if (this.cursorIndex === null) {
      return;
    }
    const [start, end] = Private.getCurrentWordBoundaries(
      this.value,
      this.cursorIndex
    );
    this.value = this.value.slice(0, start) + newWord + this.value.slice(end);
  }
  /**
   * The mentioned user list.
   */
  get mentions() {
    return this._mentions;
  }
  /**
   * Add a user mention.
   */
  addMention(user) {
    const usernames = this._mentions.map(user => user.username);
    if (!usernames.includes(user.username)) {
      this._mentions.push(user);
    }
  }
  /**
   * Remove a user mention.
   */
  removeMention(user) {
    const index = this._mentions.indexOf(user);
    if (index > -1) {
      this._mentions.splice(index, 1);
    }
  }
  /**
   * Dispose the input model.
   */
  dispose() {
    if (this.isDisposed) {
      return;
    }
    this._onDisposed.emit();
    this._isDisposed = true;
  }
  /**
   * A signal emitting when disposing of the model.
   */
  get onDisposed() {
    return this._onDisposed;
  }
  /**
   * Whether the input model is disposed.
   */
  get isDisposed() {
    return this._isDisposed;
  }
}
var Private;
(function (Private) {
  const WHITESPACE = new Set([' ', '\n', '\t']);
  /**
   * Returns the start index (inclusive) & end index (exclusive) that contain
   * the current word. The start & end index can be passed to `String.slice()`
   * to extract the current word. The returned range never includes any
   * whitespace character unless it is escaped by a backslash `\`.
   *
   * NOTE: the escape sequence handling here is naive and non-recursive. This
   * function considers the space in "`\\ `" as escaped, even though "`\\ `"
   * defines a backslash followed by an _unescaped_ space in most languages.
   */
  function getCurrentWordBoundaries(input, cursorIndex) {
    let start = cursorIndex;
    let end = cursorIndex;
    const n = input.length;
    while (
      // terminate when `input[start - 1]` is whitespace
      // i.e. `input[start]` is never whitespace after exiting
      (start - 1 >= 0 && !WHITESPACE.has(input[start - 1])) ||
      // unless it is preceded by a backslash
      (start - 2 >= 0 &&
        input[start - 2] === '\\' &&
        WHITESPACE.has(input[start - 1]))
    ) {
      start--;
    }
    // `end` is an exclusive index unlike `start`, hence the different `while`
    // condition here
    while (
      // terminate when `input[end]` is whitespace
      // i.e. `input[end]` may be whitespace after exiting
      (end < n && !WHITESPACE.has(input[end])) ||
      // unless it is preceded by a backslash
      (end < n &&
        end - 1 >= 0 &&
        input[end - 1] === '\\' &&
        WHITESPACE.has(input[end]))
    ) {
      end++;
    }
    return [start, end];
  }
  Private.getCurrentWordBoundaries = getCurrentWordBoundaries;
  /**
   * Gets the current (space-separated) word around the user's cursor. The current
   * word is used to generate a list of matching chat commands.
   */
  function getCurrentWord(input, cursorIndex) {
    const [start, end] = getCurrentWordBoundaries(input, cursorIndex);
    return input.slice(start, end);
  }
  Private.getCurrentWord = getCurrentWord;
})(Private || (Private = {}));
//# sourceMappingURL=input-model.js.map
