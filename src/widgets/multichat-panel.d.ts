import { PanelWithToolbar, SidePanel } from '@jupyterlab/ui-components';
import { ISignal } from '@lumino/signaling';
import { Panel } from '@lumino/widgets';
import { ChatWidget } from './chat-widget';
interface IInputToolbarRegistry {}
interface IInputToolbarRegistryFactory {
  create(): IInputToolbarRegistry;
}
interface IChatModel {
  name?: string;
  unreadMessages?: any[];
  dispose?(): void;
  unreadChanged?: any;
  ready?: Promise<void>;
}
declare namespace Chat {
  interface IOptions {}
}
/**
 * Generic sidepanel widget including multiple chats and the add chat button.
 */
export declare class MultiChatPanel extends SidePanel {
  constructor(options: MultiChatPanel.IOptions);
  /**
   * The sections of the side panel.
   */
  get sections(): ChatSection[];
  /**
   * A signal emitting when a section is added to the panel.
   */
  get sectionAdded(): ISignal<MultiChatPanel, ChatSection>;
  /**
   * Add a new widget to the chat panel.
   *
   * @param model - the model of the chat widget
   * @param displayName - the name of the chat.
   */
  addChat(args: MultiChatPanel.IAddChatArgs): ChatWidget | undefined;
  /**
   * Invoke the update of the list of available chats.
   */
  updateChatList(): void;
  /**
   * Update the list of available chats.
   */
  private _updateChatList;
  /**
   * Open a chat if it exists in the side panel.
   *
   * @param name - the name of the chat.
   * @returns a boolean, whether the chat existed in the side panel or not.
   */
  openIfExists(name: string): boolean;
  /**
   * A message handler invoked on an `'after-attach'` message.
   */
  protected onAfterAttach(): void;
  /**
   * Return the index of the chat in the list (-1 if not opened).
   *
   * @param name - the chat name.
   */
  private _getChatIndex;
  /**
   * Expand the chat from its index.
   */
  private _expandChat;
  /**
   * Handle `change` events for the HTMLSelect component.
   */
  private _chatSelected;
  /**
   * Triggered when a section is toggled. If the section is opened, all others
   * sections are closed.
   */
  private _onExpansionToggled;
  private _chatNamesChanged;
  private _sectionAdded;
  private _chatOptions;
  private _inputToolbarFactory?;
  private _updateChatListDebouncer;
  private _createModel?;
  private _getChatNames?;
  private _openInMain?;
  private _renameChat?;
  private _openChatWidget?;
}
/**
 * The chat panel namespace.
 */
export declare namespace MultiChatPanel {
  /**
   * Options of the constructor of the chat panel.
   */
  interface IOptions
    extends
      SidePanel.IOptions,
      Omit<Chat.IOptions, 'model' | 'inputToolbarRegistry'> {
    /**
     * The input toolbar factory;
     */
    inputToolbarFactory?: IInputToolbarRegistryFactory;
    /**
     * An optional callback to create a chat model.
     *
     * @param name - the name of the chat, optional.
     * @return an object that can be passed to add a chat section.
     */
    createModel?: (name?: string) => Promise<IAddChatArgs>;
    /**
     * An optional callback to get the list of existing chats.
     *
     * @returns an object with display name as key and the "full" name as value.
     */
    getChatNames?: () => Promise<{
      [name: string]: string;
    }>;
    /**
     * An optional callback to open the chat in the main area.
     *
     * @param name - the name of the chat to move.
     */
    openInMain?: (name: string) => Promise<boolean>;
    /**
     * An optional callback to rename a chat.
     *
     * @param oldName - the old name of the chat.
     * @param newName - the new name of the chat.
     * @returns - a boolean, whether the chat has been renamed or not.
     */
    renameChat?: (oldName: string, newName: string) => Promise<boolean>;
  }
  /**
   * The options for the add chat method.
   */
  interface IAddChatArgs {
    /**
     * The model of the chat.
     * No-op id undefined.
     */
    model?: IChatModel;
    /**
     * The display name of the chat in the section title.
     */
    displayName?: string;
  }
}
/**
 * The chat section containing a chat widget.
 */
export declare class ChatSection extends PanelWithToolbar {
  /**
   * Constructor of the chat section.
   */
  constructor(options: ChatSection.IOptions);
  /**
   * The display name.
   */
  get displayName(): string;
  set displayName(value: string);
  /**
   * The chat widget of the section.
   */
  get widget(): ChatWidget;
  /**
   * The model of the widget.
   */
  get model(): IChatModel;
  /**
   * Dispose of the resources held by the widget.
   */
  dispose(): void;
  /**
   *  * Update the section’s title based on the chat name.
   * */
  private _updateTitle;
  /**
   * Change the title when messages are unread.
   *
   * TODO: fix it upstream in @jupyterlab/ui-components.
   * Updating the title create a new Title widget, but does not attach again the
   * toolbar. The toolbar is attached only when the title widget is attached the first
   * time.
   */
  private _unreadChanged;
  private _chatWidget;
  private _markAsRead;
  private _spinner;
  private _displayName;
}
/**
 * The chat section namespace.
 */
export declare namespace ChatSection {
  /**
   * Options to build a chat section.
   */
  interface IOptions extends Panel.IOptions {
    /**
     * The widget to display in the section.
     */
    widget: ChatWidget;
    /**
     * An optional callback to open the chat in the main area.
     *
     * @param name - the name of the chat to move.
     */
    openInMain?: (name: string) => Promise<boolean>;
    /**
     * An optional callback to rename a chat.
     *
     * @param oldName - the old name of the chat.
     * @param newName - the new name of the chat.
     * @returns - a boolean, whether the chat has been renamed or not.
     */
    renameChat?: (oldName: string, newName: string) => Promise<boolean>;
    /**
     * The name to display in the section title.
     */
    displayName?: string;
  }
}
export {};
