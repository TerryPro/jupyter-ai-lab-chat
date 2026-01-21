/*
 * Copyright (c) Jupyter Development Team.
 * Distributed under the terms of the Modified BSD License.
 */
import { ArrayExt } from '@lumino/algorithm';
import { Signal } from '@lumino/signaling';
import { InputModel } from './input-model';
import { replaceMentionToSpan } from './utils';
import { PromiseDelegate } from '@lumino/coreutils';
/**
 * An abstract implementation of IChatModel.
 *
 * The class inheriting from it must implement at least:
 * - sendMessage(message: INewMessage)
 */
export class AbstractChatModel {
  /**
   * Create a new chat model.
   */
  constructor(options = {}) {
    var _a, _b, _c, _d;
    this._messages = [];
    this._unreadMessages = [];
    this._messagesInViewport = [];
    this._name = '';
    this._readyDelegate = new PromiseDelegate();
    this._disposed = new Signal(this);
    this._isDisposed = false;
    this._notificationId = null;
    this._writers = [];
    this._messageEditions = new Map();
    this._messagesUpdated = new Signal(this);
    this._configChanged = new Signal(this);
    this._unreadChanged = new Signal(this);
    this._viewportChanged = new Signal(this);
    this._writersChanged = new Signal(this);
    this._messageEditionAdded = new Signal(this);
    if (options.id) {
      this.id = options.id;
    }
    const config = (_a = options.config) !== null && _a !== void 0 ? _a : {};
    // Stack consecutive messages from the same user by default.
    this._config = {
      stackMessages: true,
      sendTypingNotification: true,
      ...config
    };
    this._inputModel = new InputModel({
      activeCellManager: options.activeCellManager,
      selectionWatcher: options.selectionWatcher,
      documentManager: options.documentManager,
      config: {
        sendWithShiftEnter: config.sendWithShiftEnter
      },
      onSend: input =>
        this.sendMessage({ body: input, id: `msg_${Date.now()}` })
    });
    this._commands = options.commands;
    this._activeCellManager =
      (_b = options.activeCellManager) !== null && _b !== void 0 ? _b : null;
    this._selectionWatcher =
      (_c = options.selectionWatcher) !== null && _c !== void 0 ? _c : null;
    this._documentManager =
      (_d = options.documentManager) !== null && _d !== void 0 ? _d : null;
    this._readyDelegate = new PromiseDelegate();
    this.ready.then(() => {
      this._inputModel.chatContext = this.createChatContext();
    });
  }
  /**
   * The chat model id.
   */
  get id() {
    return this._id;
  }
  set id(value) {
    this._id = value;
  }
  /**
   * The chat model name.
   */
  get name() {
    return this._name;
  }
  set name(value) {
    this._name = value;
  }
  get disposed() {
    return this._disposed;
  }
  /**
   * The chat messages list.
   */
  get messages() {
    return this._messages;
  }
  /**
   * The input model.
   */
  get input() {
    return this._inputModel;
  }
  /**
   * The current writer list.
   */
  get writers() {
    return this._writers;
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
   * Timestamp of the last read message in local storage.
   */
  get lastRead() {
    var _a;
    if (this._id === undefined) {
      return 0;
    }
    const storage = JSON.parse(
      localStorage.getItem(`@jupyter/chat:${this._id}`) || '{}'
    );
    return (_a = storage.lastRead) !== null && _a !== void 0 ? _a : 0;
  }
  set lastRead(value) {
    if (this._id === undefined) {
      return;
    }
    const storage = JSON.parse(
      localStorage.getItem(`@jupyter/chat:${this._id}`) || '{}'
    );
    storage.lastRead = value;
    localStorage.setItem(`@jupyter/chat:${this._id}`, JSON.stringify(storage));
  }
  /**
   * Promise that resolves when the model is ready.
   */
  get ready() {
    return this._readyDelegate.promise;
  }
  /**
   * Set the model as ready.
   */
  setReady() {
    this._readyDelegate.resolve();
  }
  /**
   * The chat settings.
   */
  get config() {
    return this._config;
  }
  set config(value) {
    const stackMessagesChanged =
      'stackMessages' in value &&
      this._config.stackMessages !== value.stackMessages;
    const unreadNotificationsChanged =
      'unreadNotifications' in value &&
      this._config.unreadNotifications !== value.unreadNotifications;
    this._config = { ...this._config, ...value };
    this._configChanged.emit(this._config);
    this.input.config = value;
    // Update the stacked status of the messages and the view.
    if (stackMessagesChanged) {
      if (this._config.stackMessages) {
        this._messages.slice(1).forEach((message, idx) => {
          const previousUser = this._messages[idx].sender.username;
          message.stacked = previousUser === message.sender.username;
        });
      } else {
        this._messages.forEach(message => {
          delete message.stacked;
        });
      }
      this._messagesUpdated.emit();
    }
    // remove existing notifications if they are not required anymore.
    if (unreadNotificationsChanged && !this._config.unreadNotifications) {
      this._notify(0);
    }
  }
  /**
   * The indexes list of the unread messages.
   */
  get unreadMessages() {
    return this._unreadMessages;
  }
  set unreadMessages(unread) {
    var _a;
    const recentlyRead = this._unreadMessages.filter(
      elem => !unread.includes(elem)
    );
    const unreadCountDiff = unread.length - this._unreadMessages.length;
    this._unreadMessages = unread;
    this._unreadChanged.emit(this._unreadMessages);
    // Notify the change.
    this._notify(unread.length, unreadCountDiff > 0);
    // Save the last read to the local storage.
    if (this._id !== undefined && recentlyRead.length) {
      let lastReadChanged = false;
      let lastRead =
        (_a = this.lastRead) !== null && _a !== void 0
          ? _a
          : this.messages[recentlyRead[0]].time;
      recentlyRead.forEach(index => {
        if (this.messages[index].time > lastRead) {
          lastRead = this.messages[index].time;
          lastReadChanged = true;
        }
      });
      if (lastReadChanged) {
        this.lastRead = lastRead;
      }
    }
  }
  /**
   * The indexes list of the messages currently in the viewport.
   */
  get messagesInViewport() {
    return this._messagesInViewport;
  }
  set messagesInViewport(values) {
    this._messagesInViewport = values;
    this._viewportChanged.emit(values);
  }
  /**
   * A signal emitting when the messages list is updated.
   */
  get messagesUpdated() {
    return this._messagesUpdated;
  }
  /**
   * A signal emitting when the messages list is updated.
   */
  get configChanged() {
    return this._configChanged;
  }
  /**
   * A signal emitting when unread messages change.
   */
  get unreadChanged() {
    return this._unreadChanged;
  }
  /**
   * A signal emitting when the viewport change.
   */
  get viewportChanged() {
    return this._viewportChanged;
  }
  /**
   * A signal emitting when the writers change.
   */
  get writersChanged() {
    return this._writersChanged;
  }
  /**
   * A signal emitting when the message edition input changed change.
   */
  get messageEditionAdded() {
    return this._messageEditionAdded;
  }
  /**
   * Clear the message list.
   */
  clearMessages() {
    this._messages = [];
    this._messagesUpdated.emit();
  }
  /**
   * Dispose the chat model.
   */
  dispose() {
    if (this.isDisposed) {
      return;
    }
    this._isDisposed = true;
    this._disposed.emit();
  }
  /**
   * Whether the chat handler is disposed.
   */
  get isDisposed() {
    return this._isDisposed;
  }
  /**
   * A function called before transferring the message to the panel(s).
   * Can be useful if some actions are required on the message.
   */
  formatChatMessage(message) {
    var _a;
    (_a = message.mentions) === null || _a === void 0
      ? void 0
      : _a.forEach(user => {
          message.body = replaceMentionToSpan(message.body, user);
        });
    return message;
  }
  /**
   * Function to call when a message is received.
   *
   * @param message - the message with user information and body.
   */
  messageAdded(message) {
    const messageIndex = this._messages.findIndex(msg => msg.id === message.id);
    if (messageIndex > -1) {
      // The message is an update of an existing one.
      // Let's remove it to avoid position conflict if timestamp has changed.
      this._messages.splice(messageIndex, 1);
    }
    // Find the first message that should be after this one.
    let nextMsgIndex = this._messages.findIndex(msg => msg.time > message.time);
    if (nextMsgIndex === -1) {
      // There is no message after this one, so let's insert the message at the end.
      nextMsgIndex = this._messages.length;
    }
    // Insert the message.
    this.messagesInserted(nextMsgIndex, [message]);
  }
  /**
   * Function called when messages are inserted.
   *
   * @param index - the index of the first message of the list.
   * @param messages - the messages list.
   */
  messagesInserted(index, messages) {
    var _a;
    const formattedMessages = [];
    const unreadIndexes = [];
    const lastRead = (_a = this.lastRead) !== null && _a !== void 0 ? _a : 0;
    // Format the messages.
    messages.forEach((message, idx) => {
      formattedMessages.push(this.formatChatMessage(message));
      if (message.time > lastRead) {
        unreadIndexes.push(index + idx);
      }
    });
    // Insert the messages.
    this._messages.splice(index, 0, ...formattedMessages);
    if (this._config.stackMessages) {
      // Check if some messages should be stacked by comparing each message' sender
      // with the previous one.
      const lastIdx = index + formattedMessages.length - 1;
      const start = index === 0 ? 1 : index;
      const end = this._messages.length > lastIdx + 1 ? lastIdx + 1 : lastIdx;
      for (let idx = start; idx <= end; idx++) {
        const message = this._messages[idx];
        const previousUser = this._messages[idx - 1].sender.username;
        message.stacked = previousUser === message.sender.username;
      }
    }
    this._addUnreadMessages(unreadIndexes);
    this._messagesUpdated.emit();
  }
  /**
   * Function called when messages are deleted.
   *
   * @param index - the index of the first message to delete.
   * @param count - the number of messages to delete.
   */
  messagesDeleted(index, count) {
    this._messages.splice(index, count);
    this._messagesUpdated.emit();
  }
  /**
   * Update the current writers list.
   * This implementation only propagate the list via a signal.
   */
  updateWriters(writers) {
    const compareWriters = (a, b) => {
      return (
        a.user.username === b.user.username &&
        a.user.display_name === b.user.display_name &&
        a.messageID === b.messageID
      );
    };
    if (!ArrayExt.shallowEqual(this._writers, writers, compareWriters)) {
      this._writers = writers;
      this._writersChanged.emit(writers);
    }
  }
  /**
   * Get the input model of the edited message, given its id.
   */
  getEditionModel(messageID) {
    return this._messageEditions.get(messageID);
  }
  /**
   * Get the input models of all edited messages.
   */
  getEditionModels() {
    return Array.from(this._messageEditions.values());
  }
  /**
   * Add an input model of the edited message.
   */
  addEditionModel(messageID, inputModel) {
    var _a;
    // Dispose of an hypothetic previous model for this message.
    (_a = this.getEditionModel(messageID)) === null || _a === void 0
      ? void 0
      : _a.dispose();
    this._messageEditions.set(messageID, inputModel);
    this._messageEditionAdded.emit({ id: messageID, model: inputModel });
    inputModel.onDisposed.connect(() => {
      this._messageEditions.delete(messageID);
    });
  }
  /**
   * Add unread messages to the list.
   * @param indexes - list of new indexes.
   */
  _addUnreadMessages(indexes) {
    const unread = new Set(this._unreadMessages);
    indexes.forEach(index => unread.add(index));
    this.unreadMessages = Array.from(unread.values());
  }
  /**
   * Notifications on unread messages.
   *
   * @param unreadCount - number of unread messages.
   *    If the value is 0, existing notification will be deleted.
   * @param canCreate - whether to create a notification if it does not exist.
   *    Usually it is used when there are new unread messages, and not when the
   *    unread messages count decrease.
   */
  _notify(unreadCount, canCreate = false) {
    if (this._commands) {
      if (unreadCount && this._config.unreadNotifications) {
        // Update the notification if exist.
        this._commands
          .execute('apputils:update-notification', {
            id: this._notificationId,
            message: `${unreadCount} incoming message(s) ${this._name ? 'in ' + this._name : ''}`
          })
          .then(success => {
            // Create a new notification only if messages are added.
            if (!success && canCreate) {
              this._commands
                .execute('apputils:notify', {
                  type: 'info',
                  message: `${unreadCount} incoming message(s) in ${this._name}`
                })
                .then(id => {
                  this._notificationId = id;
                });
            }
          });
      } else if (this._notificationId) {
        // Delete notification if there is no more unread messages.
        this._commands.execute('apputils:dismiss-notification', {
          id: this._notificationId
        });
        this._notificationId = null;
      }
    }
  }
}
/**
 * An abstract base class implementing `IChatContext`. This can be extended into
 * a complete implementation, as done in `jupyterlab-chat`.
 */
export class AbstractChatContext {
  constructor(options) {
    this._model = options.model;
  }
  get name() {
    return this._model.name;
  }
  get messages() {
    return [...this._model.messages];
  }
  get user() {
    var _a;
    return (_a = this._model) === null || _a === void 0 ? void 0 : _a.user;
  }
}
//# sourceMappingURL=model.js.map
