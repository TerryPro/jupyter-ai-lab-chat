import { IWidgetTracker, MainAreaWidget } from '@jupyterlab/apputils';
import { Token } from '@lumino/coreutils';
import { ChatWidget } from './widgets';
/**
 * the chat tracker type.
 */
export type IChatTracker = IWidgetTracker<
  ChatWidget | MainAreaWidget<ChatWidget>
>;
/**
 * A chat tracker token.
 */
export declare const IChatTracker: Token<IChatTracker>;
