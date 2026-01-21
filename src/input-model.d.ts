import { IDocumentManager } from '@jupyterlab/docmanager';
import { IDisposable } from '@lumino/disposable';
import { ISignal } from '@lumino/signaling';
import { IActiveCellManager } from './active-cell-manager';
import { ISelectionWatcher } from './selection-watcher';
import { IChatContext } from './model';
import { IAttachment, IUser } from './types';
/**
 * The chat input interface.
 */
export interface IInputModel extends IDisposable {
  /**
   * The chat context (a subset of the chat model).
   */
  chatContext?: IChatContext;
  /**
   * Function to send a message.
   */
  send: (content: string) => void;
  /**
   * Optional function to cancel edition.
   */
  cancel: (() => void) | undefined;
  /**
   * The entire input value.
   */
  value: string;
  /**
   * A signal emitting when the value has changed.
   */
  readonly valueChanged: ISignal<IInputModel, string>;
  /**
   * The current cursor index.
   * This refers to the index of the character in front of the cursor.
   */
  cursorIndex: number | null;
  /**
   * A signal emitting when the cursor position has changed.
   */
  readonly cursorIndexChanged: ISignal<IInputModel, number | null>;
  /**
   * The current word behind the user's cursor, space-separated.
   */
  readonly currentWord: string | null;
  /**
   * A signal emitting when the current word has changed.
   */
  readonly currentWordChanged: ISignal<IInputModel, string | null>;
  /**
   * Get the active cell manager.
   */
  readonly activeCellManager: IActiveCellManager | null;
  /**
   * Get the selection watcher.
   */
  readonly selectionWatcher: ISelectionWatcher | null;
  /**
   * Get the document manager.
   */
  readonly documentManager: IDocumentManager | null;
  /**
   * The input configuration.
   */
  config: InputModel.IConfig;
  /**
   * A signal emitting when the messages list is updated.
   */
  readonly configChanged: ISignal<IInputModel, InputModel.IConfig>;
  /**
   * Function to request the focus on the input of the chat.
   */
  focus(): void;
  /**
   * A signal emitting when the focus is requested on the input.
   */
  readonly focusInputSignal?: ISignal<IInputModel, void>;
  /**
   * The attachments list.
   */
  readonly attachments: IAttachment[];
  /**
   * Add attachment to the next message to send.
   */
  addAttachment?(attachment: IAttachment): void;
  /**
   * Remove attachment to the next message to send.
   */
  removeAttachment?(attachment: IAttachment): void;
  /**
   * Clear the attachment list.
   */
  clearAttachments(): void;
  /**
   * Unique identifier for the input (needed for drag-and-drop).
   */
  readonly id: string;
  /**
   * A signal emitting when the attachment list has changed.
   */
  readonly attachmentsChanged?: ISignal<IInputModel, IAttachment[]>;
  /**
   * Replace the current word in the input with a new one.
   */
  replaceCurrentWord(newWord: string): void;
  /**
   * The mentioned user list.
   */
  readonly mentions: IUser[];
  /**
   * Add user mention.
   */
  addMention?(user: IUser): void;
  /**
   * Remove a user mention.
   */
  removeMention(user: IUser): void;
  /**
   * Clear mentions list.
   */
  clearMentions(): void;
  /**
   * A signal emitting when disposing of the model.
   */
  readonly onDisposed: ISignal<InputModel, void>;
}
/**
 * The input model.
 */
export declare class InputModel implements IInputModel {
  constructor(options: InputModel.IOptions);
  /**
   * The chat context (a readonly subset of the chat model);
   */
  get chatContext(): IChatContext | undefined;
  set chatContext(value: IChatContext | undefined);
  /**
   * Function to send a message.
   */
  send: (input: string) => void;
  /**
   * Optional function to cancel edition.
   */
  cancel: (() => void) | undefined;
  /**
   * Unique identifier for the input (needed for drag-and-drop).
   */
  get id(): string;
  /**
   * The entire input value.
   */
  get value(): string;
  set value(newInput: string);
  /**
   * A signal emitting when the value has changed.
   */
  get valueChanged(): ISignal<IInputModel, string>;
  /**
   * The cursor position in the input.
   */
  get cursorIndex(): number | null;
  set cursorIndex(newIndex: number | null);
  /**
   * A signal emitting when the cursor position has changed.
   */
  get cursorIndexChanged(): ISignal<IInputModel, number | null>;
  /**
   * The current word behind the user's cursor, space-separated.
   */
  get currentWord(): string | null;
  /**
   * A signal emitting when the current word has changed.
   */
  get currentWordChanged(): ISignal<IInputModel, string | null>;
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
   * The input configuration.
   */
  get config(): InputModel.IConfig;
  set config(value: Partial<InputModel.IConfig>);
  /**
   * A signal emitting when the configuration is updated.
   */
  get configChanged(): ISignal<IInputModel, InputModel.IConfig>;
  /**
   * Function to request the focus on the input of the chat.
   */
  focus(): void;
  /**
   * A signal emitting when the focus is requested on the input.
   */
  get focusInputSignal(): ISignal<IInputModel, void>;
  /**
   * The attachments list.
   */
  get attachments(): IAttachment[];
  /**
   * Add attachment to send with next message.
   */
  addAttachment: (attachment: IAttachment) => void;
  /**
   * Remove attachment to be sent.
   */
  removeAttachment: (attachment: IAttachment) => void;
  /**
   * Update attachments.
   */
  clearAttachments: () => void;
  /**
   * A signal emitting when the input attachments changed.
   */
  get attachmentsChanged(): ISignal<IInputModel, IAttachment[]>;
  /**
   * Replace the current word in the input with a new one.
   */
  replaceCurrentWord(newWord: string): void;
  /**
   * The mentioned user list.
   */
  get mentions(): IUser[];
  /**
   * Add a user mention.
   */
  addMention(user: IUser): void;
  /**
   * Remove a user mention.
   */
  removeMention(user: IUser): void;
  /**
   * Clear mentions list.
   */
  clearMentions: () => void;
  /**
   * Dispose the input model.
   */
  dispose(): void;
  /**
   * A signal emitting when disposing of the model.
   */
  get onDisposed(): ISignal<InputModel, void>;
  /**
   * Whether the input model is disposed.
   */
  get isDisposed(): boolean;
  private _id;
  private _onSend;
  private _chatContext?;
  private _value;
  private _cursorIndex;
  private _currentWord;
  private _attachments;
  private _mentions;
  private _activeCellManager;
  private _selectionWatcher;
  private _documentManager;
  private _config;
  private _valueChanged;
  private _cursorIndexChanged;
  private _currentWordChanged;
  private _configChanged;
  private _focusInputSignal;
  private _attachmentsChanged;
  private _onDisposed;
  private _isDisposed;
}
export declare namespace InputModel {
  interface IOptions {
    /**
     * The chat context (a subset of the chat model).
     */
    chatContext?: IChatContext;
    /**
     * The function that should send the message.
     * @param content - the content of the message.
     * @param model - the model of the input sending the message.
     */
    onSend: (content: string, model?: InputModel) => void;
    /**
     * Function that should cancel the message edition.
     */
    onCancel?: () => void;
    /**
     * The initial value of the input.
     */
    value?: string;
    /**
     * The initial attachments.
     */
    attachments?: IAttachment[];
    /**
     * The initial mentions.
     */
    mentions?: IUser[];
    /**
     * The current cursor index.
     * This refers to the index of the character in front of the cursor.
     */
    cursorIndex?: number;
    /**
     * Optional unique identifier for this input model.
     * If not provided, one will be generated automatically.
     */
    id?: string;
    /**
     * The configuration for the input component.
     */
    config?: IConfig;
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
  interface IConfig {
    /**
     * Whether to send a message via Shift-Enter instead of Enter.
     */
    sendWithShiftEnter?: boolean;
  }
}
