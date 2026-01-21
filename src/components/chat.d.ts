/// <reference types="react" />
import { IThemeManager } from '@jupyterlab/apputils';
import { IRenderMimeRegistry } from '@jupyterlab/rendermime';
import { IInputToolbarRegistry } from './input';
import { IChatModel } from '../model';
import {
  IAttachmentOpenerRegistry,
  IChatCommandRegistry,
  IMessageFooterRegistry
} from '../registers';
import { ChatArea } from '../types';
export declare function ChatBody(props: Chat.IChatProps): JSX.Element;
export declare function Chat(props: Chat.IOptions): JSX.Element;
/**
 * The chat UI namespace
 */
export declare namespace Chat {
  /**
   * The props for the chat body component.
   */
  interface IChatProps {
    /**
     * The chat model.
     */
    model: IChatModel;
    /**
     * The rendermime registry.
     */
    rmRegistry: IRenderMimeRegistry;
    /**
     * Chat command registry.
     */
    chatCommandRegistry?: IChatCommandRegistry;
    /**
     * Attachment opener registry.
     */
    attachmentOpenerRegistry?: IAttachmentOpenerRegistry;
    /**
     * The input toolbar registry
     */
    inputToolbarRegistry?: IInputToolbarRegistry;
    /**
     * The footer registry.
     */
    messageFooterRegistry?: IMessageFooterRegistry;
    /**
     * The welcome message.
     */
    welcomeMessage?: string;
    /**
     * The area where the chat is displayed.
     */
    area?: ChatArea;
  }
  /**
   * The options to build the Chat UI.
   */
  interface IOptions extends IChatProps {
    /**
     * The theme manager.
     */
    themeManager?: IThemeManager | null;
    /**
     * A settings panel that can be used for dedicated settings (e.g. jupyter-ai)
     */
    settingsPanel?: () => JSX.Element;
  }
  /**
   * The view to render.
   * The settings view is available only if the settings panel is provided in options.
   */
  enum View {
    chat = 0,
    settings = 1
  }
}
