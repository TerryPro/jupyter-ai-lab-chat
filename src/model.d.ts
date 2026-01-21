import { IDocumentManager } from '@jupyterlab/docmanager';
import { CommandRegistry } from '@lumino/commands';
import { IDisposable } from '@lumino/disposable';
import { ISignal } from '@lumino/signaling';
import { IActiveCellManager } from './active-cell-manager';
import { IInputModel } from './input-model';
import { ISelectionWatcher } from './selection-watcher';
import {
  IChatHistory,
  INewMessage,
  IChatMessage,
  IConfig,
  IUser
} from './types';
/**
 * The chat model interface.
 */
export interface IChatModel extends IDisposable {
  /**
   * The chat model name.
   */
  name: string;
  /**
   * The configuration for the chat panel.
   */
  config: IConfig;
  /**
   * The indexes list of the unread messages.
   */
  unreadMessages: number[];
  /**
   * The promise resolving when the model is ready.
   */
  readonly ready: Promise<void>;
  /**
   * The indexes list of the messages currently in the viewport.
   */
  messagesInViewport?: number[];
  /**
   * The user connected to the chat panel.
   */
  readonly user?: IUser;
  /**
   * The chat messages list.
   */
  readonly messages: IChatMessage[];
  /**
   * The input model.
   */
  readonly input: IInputModel;
  /**
   * The current writer list.
   */
  readonly writers: IChatModel.IWriter[];
  /**
   * Get the active cell manager.
   */
  readonly activeCellManager: IActiveCellManager | null;
  /**
   * Get the selection watcher.
   */
  readonly selectionWatcher: ISelectionWatcher | null;
  /**
   * Get the selection watcher.
   */
  readonly documentManager: IDocumentManager | null;
  /**
   * A signal emitting when the messages list is updated.
   */
  readonly messagesUpdated: ISignal<IChatModel, void>;
  /**
   * A signal emitting when the messages list is updated.
   */
  readonly configChanged: ISignal<IChatModel, IConfig>;
  /**
   * A signal emitting when unread messages change.
   */
  readonly unreadChanged?: ISignal<IChatModel, number[]>;
  /**
   * A signal emitting when the viewport change.
   */
  readonly viewportChanged?: ISignal<IChatModel, number[]>;
  /**
   * A signal emitting when the writers change.
   */
  readonly writersChanged?: ISignal<IChatModel, IChatModel.IWriter[]>;
  /**
   * A signal emitting when the message edition input changed change.
   */
  readonly messageEditionAdded: ISignal<IChatModel, IChatModel.IMessageEdition>;
  /**
   * Send a message, to be defined depending on the chosen technology.
   * Default to no-op.
   *
   * @param message - the message to send.
   * @returns whether the message has been sent or not, or nothing if not needed.
   */
  sendMessage(message: INewMessage): Promise<boolean | void> | boolean | void;
  /**
   * Clear the message list.
   */
  clearMessages(): void;
  /**
   * Optional, to update a message from the chat panel.
   *
   * @param id - the unique ID of the message.
   * @param message - the updated message.
   */
  updateMessage?(
    id: string,
    message: IChatMessage
  ): Promise<boolean | void> | boolean | void;
  /**
   * Optional, to delete a message from the chat.
   *
   * @param id - the unique ID of the message.
   */
  deleteMessage?(id: string): Promise<boolean | void> | boolean | void;
  /**
   * Optional, to get messages history.
   */
  getHistory?(): Promise<IChatHistory>;
  /**
   * Dispose the chat model.
   */
  dispose(): void;
  /**
   * Whether the chat handler is disposed.
   */
  isDisposed: boolean;
  /**
   * Function to call when a message is received.
   *
   * @param message - the message with user information and body.
   */
  messageAdded(message: IChatMessage): void;
  /**
   * Function called when messages are inserted.
   *
   * @param index - the index of the first message of the list.
   * @param messages - the messages list.
   */
  messagesInserted(index: number, messages: IChatMessage[]): void;
  /**
   * Function called when messages are deleted.
   *
   * @param index - the index of the first message to delete.
   * @param count - the number of messages to delete.
   */
  messagesDeleted(index: number, count: number): void;
  /**
   * Update the current writers list.
   */
  updateWriters(writers: IChatModel.IWriter[]): void;
  /**
   * Create the chat context that will be passed to the input model.
   */
  createChatContext(): IChatContext;
  /**
   * Get the input model of the edited message, given its id.
   */
  getEditionModel(messageID: string): IInputModel | undefined;
  /**
   * Get the input models of all edited messages.
   */
  getEditionModels(): IInputModel[];
  /**
   * Add an input model of the edited message.
   */
  addEditionModel(messageID: string, inputModel: IInputModel): void;
}
/**
 * An abstract implementation of IChatModel.
 *
 * The class inheriting from it must implement at least:
 * - sendMessage(message: INewMessage)
 */
export declare abstract class AbstractChatModel implements IChatModel {
  /**
   * Create a new chat model.
   */
  constructor(options?: IChatModel.IOptions);
  /**
   * The chat model id.
   */
  get id(): string | undefined;
  set id(value: string | undefined);
  /**
   * The chat model name.
   */
  get name(): string;
  set name(value: string);
  get disposed(): ISignal<AbstractChatModel, void>;
  /**
   * The chat messages list.
   */
  get messages(): IChatMessage[];
  /**
   * The input model.
   */
  get input(): IInputModel;
  /**
   * The current writer list.
   */
  get writers(): IChatModel.IWriter[];
  /**
   * Get the active cell manager.
   */
  get activeCellManager(): IActiveCellManager | null;
  /**
   * Get the selection watcher.
   */
  get selectionWatcher(): ISelectionWatcher | null;
  /**
   * Get the document manager.
   */
  get documentManager(): IDocumentManager | null;
  /**
   * Timestamp of the last read message in local storage.
   */
  get lastRead(): number;
  set lastRead(value: number);
  /**
   * Promise that resolves when the model is ready.
   */
  get ready(): Promise<void>;
  /**
   * Set the model as ready.
   */
  protected setReady(): void;
  /**
   * The chat settings.
   */
  get config(): IConfig;
  set config(value: Partial<IConfig>);
  /**
   * The indexes list of the unread messages.
   */
  get unreadMessages(): number[];
  set unreadMessages(unread: number[]);
  /**
   * The indexes list of the messages currently in the viewport.
   */
  get messagesInViewport(): number[];
  set messagesInViewport(values: number[]);
  /**
   * A signal emitting when the messages list is updated.
   */
  get messagesUpdated(): ISignal<IChatModel, void>;
  /**
   * A signal emitting when the messages list is updated.
   */
  get configChanged(): ISignal<IChatModel, IConfig>;
  /**
   * A signal emitting when unread messages change.
   */
  get unreadChanged(): ISignal<IChatModel, number[]>;
  /**
   * A signal emitting when the viewport change.
   */
  get viewportChanged(): ISignal<IChatModel, number[]>;
  /**
   * A signal emitting when the writers change.
   */
  get writersChanged(): ISignal<IChatModel, IChatModel.IWriter[]>;
  /**
   * A signal emitting when the message edition input changed change.
   */
  get messageEditionAdded(): ISignal<IChatModel, IChatModel.IMessageEdition>;
  /**
   * Send a message, to be defined depending on the chosen technology.
   * Default to no-op.
   *
   * @param message - the message to send.
   * @returns whether the message has been sent or not.
   */
  abstract sendMessage(
    message: INewMessage
  ): Promise<boolean | void> | boolean | void;
  /**
   * Clear the message list.
   */
  clearMessages(): void;
  /**
   * Dispose the chat model.
   */
  dispose(): void;
  /**
   * Whether the chat handler is disposed.
   */
  get isDisposed(): boolean;
  /**
   * A function called before transferring the message to the panel(s).
   * Can be useful if some actions are required on the message.
   */
  protected formatChatMessage(message: IChatMessage): IChatMessage;
  /**
   * Function to call when a message is received.
   *
   * @param message - the message with user information and body.
   */
  messageAdded(message: IChatMessage): void;
  /**
   * Function called when messages are inserted.
   *
   * @param index - the index of the first message of the list.
   * @param messages - the messages list.
   */
  messagesInserted(index: number, messages: IChatMessage[]): void;
  /**
   * Function called when messages are deleted.
   *
   * @param index - the index of the first message to delete.
   * @param count - the number of messages to delete.
   */
  messagesDeleted(index: number, count: number): void;
  /**
   * Update the current writers list.
   * This implementation only propagate the list via a signal.
   */
  updateWriters(writers: IChatModel.IWriter[]): void;
  /**
   * Create the chat context that will be passed to the input model.
   */
  abstract createChatContext(): IChatContext;
  /**
   * Get the input model of the edited message, given its id.
   */
  getEditionModel(messageID: string): IInputModel | undefined;
  /**
   * Get the input models of all edited messages.
   */
  getEditionModels(): IInputModel[];
  /**
   * Add an input model of the edited message.
   */
  addEditionModel(messageID: string, inputModel: IInputModel): void;
  /**
   * Add unread messages to the list.
   * @param indexes - list of new indexes.
   */
  private _addUnreadMessages;
  /**
   * Notifications on unread messages.
   *
   * @param unreadCount - number of unread messages.
   *    If the value is 0, existing notification will be deleted.
   * @param canCreate - whether to create a notification if it does not exist.
   *    Usually it is used when there are new unread messages, and not when the
   *    unread messages count decrease.
   */
  private _notify;
  private _messages;
  private _unreadMessages;
  private _messagesInViewport;
  private _id;
  private _name;
  private _config;
  private _readyDelegate;
  private _inputModel;
  private _disposed;
  private _isDisposed;
  private _commands?;
  private _activeCellManager;
  private _selectionWatcher;
  private _documentManager;
  private _notificationId;
  private _writers;
  private _messageEditions;
  private _messagesUpdated;
  private _configChanged;
  private _unreadChanged;
  private _viewportChanged;
  private _writersChanged;
  private _messageEditionAdded;
}
/**
 * The chat model namespace.
 */
export declare namespace IChatModel {
  /**
   * The instantiation options for a ChatModel.
   */
  interface IOptions {
    /**
     * The id of the chat.
     */
    id?: string;
    /**
     * Initial config for the chat widget.
     */
    config?: IConfig;
    /**
     * Commands registry.
     */
    commands?: CommandRegistry;
    /**
     * Active cell manager.
     */
    activeCellManager?: IActiveCellManager | null;
    /**
     * Selection watcher.
     */
    selectionWatcher?: ISelectionWatcher | null;
    /**
     * Document manager.
     */
    documentManager?: IDocumentManager | null;
  }
  /**
   * Representation of a message edition.
   */
  interface IMessageEdition {
    /**
     * The id of the edited message.
     */
    id: string;
    /**
     * The model of the input editing the message.
     */
    model: IInputModel;
  }
  /**
   * Writer interface, including the message ID if the writer is editing a message.
   */
  interface IWriter {
    /**
     * The user currently writing.
     */
    user: IUser;
    /**
     * The message ID (optional)
     */
    messageID?: string;
  }
}
/**
 * Interface of the chat context, a 'subset' of the model with readonly attribute,
 * which can be passed to the input model.
 * This allows third party extensions to get some attribute of the model without
 * exposing the method that can modify it.
 */
export interface IChatContext {
  /**
   * The name of the chat.
   */
  readonly name: string;
  /**
   * A copy of the messages.
   */
  readonly messages: IChatMessage[];
  /**
   * A list of all users who have connected to this chat.
   */
  readonly users: IUser[];
  /**
   * Current user connected with the chat panel
   */
  readonly user: IUser | undefined;
}
/**
 * An abstract base class implementing `IChatContext`. This can be extended into
 * a complete implementation, as done in `jupyterlab-chat`.
 */
export declare abstract class AbstractChatContext implements IChatContext {
  constructor(options: { model: IChatModel });
  get name(): string;
  get messages(): IChatMessage[];
  get user(): IUser | undefined;
  /**
   * ABSTRACT: Should return a list of users who have connected to this chat.
   */
  abstract get users(): IUser[];
  protected _model: IChatModel;
}
